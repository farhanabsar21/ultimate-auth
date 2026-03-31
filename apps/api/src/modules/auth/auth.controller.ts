import { Request, Response } from "express";
import * as authService from "./auth.service";
import {
  clearRefreshTokenCookie,
  setRefreshTokenCookie,
} from "../../common/utils/cookies";
import { env } from "../../config";
import { createAuditLog } from "common/services/audit-log.service";
import {
  sendPasswordResetEmail,
  sendVerificationEmail,
} from "common/services/email.service";

function getRequestMeta(req: Request) {
  return {
    userAgent: req.get("user-agent") || "unknown",
    ipAddress: req.ip,
  };
}

export async function register(req: Request, res: Response) {
  const result = await authService.register(req.body);

  await sendVerificationEmail(result.user.email, result.verificationToken);

  await createAuditLog({
    userId: result.user.id,
    action: "auth.register",
    ipAddress: req.ip,
    userAgent: req.get("user-agent") || "unknown",
  });

  return res.status(201).json({
    success: true,
    message: "Registration successful. Please verify your email.",
    data: {
      user: result.user,
      verificationToken:
        env.NODE_ENV === "production" ? undefined : result.verificationToken,
    },
  });
}

export async function login(req: Request, res: Response) {
  const result = await authService.login(req.body, getRequestMeta(req));

  setRefreshTokenCookie(res, result.refreshToken);

  await createAuditLog({
    userId: result.user.id,
    action: "auth.login.success",
    ipAddress: req.ip,
    userAgent: req.get("user-agent") || "unknown",
  });

  return res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      accessToken: result.accessToken,
      user: result.user,
    },
  });
}

export async function refresh(req: Request, res: Response) {
  const refreshToken = req.cookies?.[env.COOKIE_NAME];

  if (!refreshToken) {
    return res.status(401).json({
      success: false,
      message: "Refresh token missing",
    });
  }

  const result = await authService.refresh(refreshToken);

  setRefreshTokenCookie(res, result.refreshToken);

  return res.status(200).json({
    success: true,
    message: "Token refreshed successfully",
    data: {
      accessToken: result.accessToken,
    },
  });
}

export async function logout(req: Request, res: Response) {
  const refreshToken = req.cookies?.[env.COOKIE_NAME];

  if (refreshToken) {
    await authService.logout(refreshToken);
  }

  clearRefreshTokenCookie(res);

  if (req.user?.id) {
    await createAuditLog({
      userId: req.user.id,
      action: "auth.logout",
      ipAddress: req.ip,
      userAgent: req.get("user-agent") || "unknown",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Logout successful",
    data: null,
  });
}

export async function me(req: Request, res: Response) {
  return res.status(200).json({
    success: true,
    message: "Current user fetched successfully",
    data: {
      user: req.user,
    },
  });
}

export async function forgotPassword(req: Request, res: Response) {
  const result = await authService.forgotPassword(req.body.email);

  if (result.resetToken) {
    await sendPasswordResetEmail(req.body.email, result.resetToken);
  }

  await createAuditLog({
    action: "auth.password.reset.requested",
    metadata: {
      email: req.body.email,
    },
    ipAddress: req.ip,
    userAgent: req.get("user-agent") || "unknown",
  });

  return res.status(200).json({
    success: true,
    message: "Password reset email sent if the account exists",
    data: null,
  });
}

export async function resetPassword(req: Request, res: Response) {
  await authService.resetPassword(req.body.token, req.body.newPassword);

  await createAuditLog({
    action: "auth.password.reset.completed",
    ipAddress: req.ip,
    userAgent: req.get("user-agent") || "unknown",
  });

  clearRefreshTokenCookie(res);

  return res.status(200).json({
    success: true,
    message: "Password reset successful",
    data: null,
  });
}

export async function verifyEmail(req: Request, res: Response) {
  await authService.verifyEmail(req.body.token);

  await createAuditLog({
    action: "auth.email.verified",
    ipAddress: req.ip,
    userAgent: req.get("user-agent") || "unknown",
  });

  return res.status(200).json({
    success: true,
    message: "Email verified successfully",
    data: null,
  });
}

export async function resendVerification(req: Request, res: Response) {
  const result = await authService.resendVerification(req.body.email);

  if (result.verificationToken) {
    await sendVerificationEmail(req.body.email, result.verificationToken);
  }

  return res.status(200).json({
    success: true,
    message: "Verification email sent if the account exists",
    data: null,
  });
}
