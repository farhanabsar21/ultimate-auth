import { Router } from "express";
import * as authController from "./auth.controller";
import { validateRequest } from "../../common/middleware/validate-request";
import { asyncHandler } from "../../common/utils/async-handler";
import {
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resendVerificationSchema,
  resetPasswordSchema,
  verifyEmailSchema,
} from "./auth.validation";
import { authenticate } from "../../common/middleware/authenticate";
import {
  authRateLimiter,
  loginRateLimiter,
  passwordResetRateLimiter,
} from "common/middleware/rate-limit";

const router = Router();

router.post(
  "/register",
  validateRequest(registerSchema),
  asyncHandler(authController.register),
);

router.post(
  "/login",
  validateRequest(loginSchema),
  asyncHandler(authController.login),
);

router.post("/refresh", asyncHandler(authController.refresh));
router.post("/logout", asyncHandler(authController.logout));
router.get("/me", authenticate, asyncHandler(authController.me));

router.post(
  "/forgot-password",
  validateRequest(forgotPasswordSchema),
  asyncHandler(authController.forgotPassword),
);

router.post(
  "/reset-password",
  validateRequest(resetPasswordSchema),
  asyncHandler(authController.resetPassword),
);

router.post(
  "/verify-email",
  validateRequest(verifyEmailSchema),
  asyncHandler(authController.verifyEmail),
);

router.post(
  "/resend-verification",
  validateRequest(resendVerificationSchema),
  asyncHandler(authController.resendVerification),
);

router.post(
  "/register",
  authRateLimiter,
  validateRequest(registerSchema),
  asyncHandler(authController.register),
);

router.post(
  "/login",
  loginRateLimiter,
  validateRequest(loginSchema),
  asyncHandler(authController.login),
);

router.post(
  "/forgot-password",
  passwordResetRateLimiter,
  validateRequest(forgotPasswordSchema),
  asyncHandler(authController.forgotPassword),
);

router.post(
  "/reset-password",
  passwordResetRateLimiter,
  validateRequest(resetPasswordSchema),
  asyncHandler(authController.resetPassword),
);

router.post(
  "/verify-email",
  authRateLimiter,
  validateRequest(verifyEmailSchema),
  asyncHandler(authController.verifyEmail),
);

router.post(
  "/resend-verification",
  authRateLimiter,
  validateRequest(resendVerificationSchema),
  asyncHandler(authController.resendVerification),
);

export { router as authRoutes };
