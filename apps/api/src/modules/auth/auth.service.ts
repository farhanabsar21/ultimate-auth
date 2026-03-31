import { Types } from "mongoose";
import { UnauthorizedError } from "../../common/errors/unauthorized-error";
import { BadRequestError } from "../../common/errors/bad-request-error";
import { User } from "../users/user.model";
import { Role } from "../roles/role.model";
import { Session } from "../sessions/session.model";
import { EmailVerificationToken } from "../tokens/email-verification-token.model";
import { comparePassword, hashPassword } from "../../common/utils/hash";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../common/utils/jwt";
import { generateRandomToken, hashToken } from "../../common/utils/token";
import type {
  AuthResponse,
  LoginInput,
  PublicUser,
  RegisterInput,
} from "./auth.types";
import { PasswordResetToken } from "../tokens/password-reset-token.model";

function toObjectId(id: string): Types.ObjectId {
  return new Types.ObjectId(id);
}

async function buildPublicUser(userId: string): Promise<PublicUser> {
  const user = await User.findById(userId).lean();

  if (!user) {
    throw new UnauthorizedError("User not found");
  }

  const roles = await Role.find({ _id: { $in: user.roleIds } }).lean();

  const roleNames = roles.map((role) => role.name);
  const rolePermissions = roles.flatMap((role) => role.permissions);
  const permissions = Array.from(
    new Set([...(user.permissionOverrides ?? []), ...rolePermissions]),
  );

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    isEmailVerified: user.isEmailVerified,
    isActive: user.isActive,
    roles: roleNames,
    permissions,
  };
}

async function getDefaultUserRoleId(): Promise<Types.ObjectId> {
  const userRole = await Role.findOne({ name: "user" }).lean();

  if (!userRole) {
    throw new BadRequestError(
      "Default role 'user' not found. Seed roles first.",
    );
  }

  return toObjectId(userRole._id.toString());
}

export async function register(
  input: RegisterInput,
): Promise<{ user: PublicUser; verificationToken: string }> {
  const email = input.email.trim().toLowerCase();

  const existingUser = await User.findOne({ email }).lean();

  if (existingUser) {
    throw new BadRequestError("Email already in use");
  }

  const passwordHash = await hashPassword(input.password);
  const defaultRoleId = await getDefaultUserRoleId();

  const user = await User.create({
    name: input.name.trim(),
    email,
    passwordHash,
    isEmailVerified: false,
    isActive: true,
    roleIds: [defaultRoleId],
    permissionOverrides: [],
  });

  const rawVerificationToken = generateRandomToken();

  await EmailVerificationToken.create({
    userId: user._id,
    tokenHash: hashToken(rawVerificationToken),
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24),
  });

  return {
    user: await buildPublicUser(user._id.toString()),
    verificationToken: rawVerificationToken,
  };
}

export async function login(
  input: LoginInput,
  meta?: { userAgent?: string; ipAddress?: string },
): Promise<AuthResponse & { refreshToken: string }> {
  const email = input.email.trim().toLowerCase();

  const user = await User.findOne({ email });

  if (!user) {
    throw new UnauthorizedError("Invalid credentials");
  }

  if (!user.isActive) {
    throw new UnauthorizedError("Account is inactive");
  }

  if (!user.isEmailVerified) {
    throw new UnauthorizedError("Please verify your email before logging in");
  }

  const isPasswordValid = await comparePassword(
    input.password,
    user.passwordHash,
  );

  if (!isPasswordValid) {
    throw new UnauthorizedError("Invalid credentials");
  }

  const session = await Session.create({
    userId: user._id,
    refreshTokenHash: "pending",
    userAgent: meta?.userAgent,
    ipAddress: meta?.ipAddress,
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    isRevoked: false,
    lastUsedAt: new Date(),
  });

  const accessToken = signAccessToken({
    userId: user._id.toString(),
    sessionId: session._id.toString(),
  });

  const refreshToken = signRefreshToken({
    userId: user._id.toString(),
    sessionId: session._id.toString(),
  });

  session.refreshTokenHash = hashToken(refreshToken);
  await session.save();

  user.lastLoginAt = new Date();
  await user.save();

  return {
    accessToken,
    refreshToken,
    user: await buildPublicUser(user._id.toString()),
  };
}

export async function refresh(
  refreshToken: string,
): Promise<{ accessToken: string; refreshToken: string }> {
  const payload = verifyRefreshToken(refreshToken);

  if (payload.type !== "refresh") {
    throw new UnauthorizedError("Invalid refresh token");
  }

  const session = await Session.findById(payload.sessionId);

  if (!session) {
    throw new UnauthorizedError("Session not found");
  }

  if (session.isRevoked) {
    throw new UnauthorizedError("Session revoked");
  }

  if (session.expiresAt.getTime() < Date.now()) {
    throw new UnauthorizedError("Session expired");
  }

  const incomingHash = hashToken(refreshToken);

  if (session.refreshTokenHash !== incomingHash) {
    session.isRevoked = true;
    session.revokedAt = new Date();
    await session.save();

    throw new UnauthorizedError("Invalid refresh token");
  }

  const newAccessToken = signAccessToken({
    userId: payload.sub,
    sessionId: session._id.toString(),
  });

  const newRefreshToken = signRefreshToken({
    userId: payload.sub,
    sessionId: session._id.toString(),
  });

  session.refreshTokenHash = hashToken(newRefreshToken);
  session.lastUsedAt = new Date();
  await session.save();

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
  };
}

export async function logout(refreshToken: string): Promise<void> {
  const payload = verifyRefreshToken(refreshToken);

  if (payload.type !== "refresh") {
    throw new UnauthorizedError("Invalid refresh token");
  }

  const session = await Session.findById(payload.sessionId);

  if (!session) {
    return;
  }

  session.isRevoked = true;
  session.revokedAt = new Date();
  await session.save();
}

export async function forgotPassword(
  emailInput: string,
): Promise<{ resetToken?: string }> {
  const email = emailInput.trim().toLowerCase();

  const user = await User.findOne({ email });

  if (!user || !user.isActive) {
    return {};
  }

  await PasswordResetToken.deleteMany({
    userId: user._id,
    usedAt: { $exists: false },
  });

  const rawResetToken = generateRandomToken();

  await PasswordResetToken.create({
    userId: user._id,
    tokenHash: hashToken(rawResetToken),
    expiresAt: new Date(Date.now() + 1000 * 60 * 30), // 30 minutes
  });

  return {
    resetToken: rawResetToken,
  };
}

export async function resetPassword(
  rawToken: string,
  newPassword: string,
): Promise<void> {
  const tokenHash = hashToken(rawToken);

  const resetTokenDoc = await PasswordResetToken.findOne({
    tokenHash,
    usedAt: { $exists: false },
    expiresAt: { $gt: new Date() },
  });

  if (!resetTokenDoc) {
    throw new BadRequestError("Invalid or expired reset token");
  }

  const user = await User.findById(resetTokenDoc.userId);

  if (!user || !user.isActive) {
    throw new BadRequestError("User not found or inactive");
  }

  user.passwordHash = await hashPassword(newPassword);
  await user.save();

  resetTokenDoc.usedAt = new Date();
  await resetTokenDoc.save();

  await PasswordResetToken.deleteMany({
    userId: user._id,
    _id: { $ne: resetTokenDoc._id },
  });

  await Session.updateMany(
    {
      userId: user._id,
      isRevoked: false,
    },
    {
      $set: {
        isRevoked: true,
        revokedAt: new Date(),
      },
    },
  );
}

export async function verifyEmail(rawToken: string): Promise<void> {
  const tokenHash = hashToken(rawToken);

  const verificationTokenDoc = await EmailVerificationToken.findOne({
    tokenHash,
    usedAt: { $exists: false },
    expiresAt: { $gt: new Date() },
  });

  if (!verificationTokenDoc) {
    throw new BadRequestError("Invalid or expired verification token");
  }

  const user = await User.findById(verificationTokenDoc.userId);

  if (!user || !user.isActive) {
    throw new BadRequestError("User not found or inactive");
  }

  if (user.isEmailVerified) {
    verificationTokenDoc.usedAt = new Date();
    await verificationTokenDoc.save();
    return;
  }

  user.isEmailVerified = true;
  await user.save();

  verificationTokenDoc.usedAt = new Date();
  await verificationTokenDoc.save();

  await EmailVerificationToken.deleteMany({
    userId: user._id,
    _id: { $ne: verificationTokenDoc._id },
  });
}

export async function resendVerification(
  emailInput: string,
): Promise<{ verificationToken?: string }> {
  const email = emailInput.trim().toLowerCase();

  const user = await User.findOne({ email });

  if (!user || !user.isActive || user.isEmailVerified) {
    return {};
  }

  await EmailVerificationToken.deleteMany({
    userId: user._id,
    usedAt: { $exists: false },
  });

  const rawVerificationToken = generateRandomToken();

  await EmailVerificationToken.create({
    userId: user._id,
    tokenHash: hashToken(rawVerificationToken),
    expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24 hours
  });

  return {
    verificationToken: rawVerificationToken,
  };
}
