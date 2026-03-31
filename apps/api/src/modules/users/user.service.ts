import { Types } from "mongoose";
import { BadRequestError } from "../../common/errors/bad-request-error";
import { NotFoundError } from "../../common/errors/not-found-error";
import { Role } from "../roles/role.model";
import { Session } from "../sessions/session.model";
import { User } from "./user.model";
import type { AdminUserDto, UpdateUserInput } from "./user.types";

function toObjectId(id: string): Types.ObjectId {
  if (!Types.ObjectId.isValid(id)) {
    throw new BadRequestError("Invalid ID");
  }

  return new Types.ObjectId(id);
}

async function buildAdminUserDto(userDoc: {
  _id: Types.ObjectId;
  name: string;
  email: string;
  isEmailVerified: boolean;
  isActive: boolean;
  roleIds: Types.ObjectId[];
  permissionOverrides?: string[];
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
}): Promise<AdminUserDto> {
  const roles = await Role.find({ _id: { $in: userDoc.roleIds } }).lean();

  const roleNames = roles.map((role) => role.name);
  const rolePermissions = roles.flatMap((role) => role.permissions);
  const permissions = Array.from(
    new Set([...(userDoc.permissionOverrides ?? []), ...rolePermissions]),
  );

  return {
    id: userDoc._id.toString(),
    name: userDoc.name,
    email: userDoc.email,
    isEmailVerified: userDoc.isEmailVerified,
    isActive: userDoc.isActive,
    roles: roleNames,
    permissions,
    createdAt: userDoc.createdAt.toISOString(),
    updatedAt: userDoc.updatedAt.toISOString(),
    lastLoginAt: userDoc.lastLoginAt?.toISOString(),
  };
}

export async function listUsers(): Promise<AdminUserDto[]> {
  const users = await User.find({}).sort({ createdAt: -1 }).lean();

  const result = await Promise.all(
    users.map((user) => buildAdminUserDto(user)),
  );
  return result;
}

export async function getUserById(userId: string): Promise<AdminUserDto> {
  const user = await User.findById(toObjectId(userId)).lean();

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return buildAdminUserDto(user);
}

export async function updateUser(
  userId: string,
  input: UpdateUserInput,
): Promise<AdminUserDto> {
  const user = await User.findById(toObjectId(userId));

  if (!user) {
    throw new NotFoundError("User not found");
  }

  if (input.roleIds !== undefined) {
    const roleObjectIds = input.roleIds.map((id) => toObjectId(id));

    const roles = await Role.find({ _id: { $in: roleObjectIds } }).lean();

    if (roles.length !== roleObjectIds.length) {
      throw new BadRequestError("One or more roles are invalid");
    }

    user.roleIds = roleObjectIds;
  }

  if (input.isActive !== undefined) {
    user.isActive = input.isActive;
  }

  await user.save();

  const updatedUser = await User.findById(user._id).lean();

  if (!updatedUser) {
    throw new NotFoundError("User not found after update");
  }

  return buildAdminUserDto(updatedUser);
}

export async function deactivateUser(userId: string): Promise<void> {
  const user = await User.findById(toObjectId(userId));

  if (!user) {
    throw new NotFoundError("User not found");
  }

  if (!user.isActive) {
    return;
  }

  user.isActive = false;
  await user.save();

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
