import { Router } from "express";
import { authenticate } from "../../common/middleware/authenticate";
import { requirePermission } from "../../common/middleware/require-permission";
import { PERMISSIONS } from "../../common/utils/permissions";
import { asyncHandler } from "../../common/utils/async-handler";
import { validateRequest } from "../../common/middleware/validate-request";
import * as userController from "./user.controller";
import {
  deactivateUserSchema,
  getUserByIdSchema,
  updateUserSchema,
} from "./user.validation";

const router = Router();

router.get("/profile", authenticate, (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Profile route accessed successfully",
    data: {
      user: req.user,
    },
  });
});

router.get(
  "/admin-only",
  authenticate,
  requirePermission(PERMISSIONS.ADMIN_ACCESS),
  (_req, res) => {
    return res.status(200).json({
      success: true,
      message: "Admin route accessed successfully",
      data: null,
    });
  },
);

router.get(
  "/can-read-users",
  authenticate,
  requirePermission(PERMISSIONS.USER_READ),
  (_req, res) => {
    return res.status(200).json({
      success: true,
      message: "Permission route accessed successfully",
      data: {
        requiredPermission: PERMISSIONS.USER_READ,
      },
    });
  },
);

router.get(
  "/",
  authenticate,
  requirePermission(PERMISSIONS.USER_READ),
  asyncHandler(userController.listUsers),
);

router.get(
  "/:userId",
  authenticate,
  requirePermission(PERMISSIONS.USER_READ),
  validateRequest(getUserByIdSchema),
  asyncHandler(userController.getUserById),
);

router.patch(
  "/:userId",
  authenticate,
  requirePermission(PERMISSIONS.USER_UPDATE),
  validateRequest(updateUserSchema),
  asyncHandler(userController.updateUser),
);

router.delete(
  "/:userId",
  authenticate,
  requirePermission(PERMISSIONS.USER_DELETE),
  validateRequest(deactivateUserSchema),
  asyncHandler(userController.deactivateUser),
);

export { router as userRoutes };
