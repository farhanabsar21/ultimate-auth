import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.routes";
import { userRoutes } from "../modules/users/user.routes";
import { sessionRoutes } from "modules/sessions/session.routes";

const router = Router();

router.get("/health", (_req, res) => {
  return res.status(200).json({
    success: true,
    message: "API is healthy",
    data: {
      service: "ultimate-auth-api",
    },
  });
});

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/sessions", sessionRoutes);

export { router as apiRoutes };
