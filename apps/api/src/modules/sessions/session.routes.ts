import { Router } from "express";
import { authenticate } from "../../common/middleware/authenticate";
import { asyncHandler } from "../../common/utils/async-handler";
import * as sessionController from "./session.controller";

const router = Router();

router.use(authenticate);

router.get("/", asyncHandler(sessionController.listSessions));
router.delete(
  "/others",
  asyncHandler(sessionController.revokeOtherUserSessions),
);
router.delete("/:sessionId", asyncHandler(sessionController.revokeOneSession));

export { router as sessionRoutes };
