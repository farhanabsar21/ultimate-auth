import { Request, Response } from "express";
import * as sessionService from "./session.service";

export async function listSessions(req: Request, res: Response) {
  const sessions = await sessionService.listUserSessions(
    req.user!.id,
    req.user!.sessionId,
  );

  return res.status(200).json({
    success: true,
    message: "Sessions fetched successfully",
    data: {
      sessions,
    },
  });
}

export async function revokeOneSession(req: Request, res: Response) {
  await sessionService.revokeSession(
    req.user!.id,
    req.params.sessionId as string,
    req.user!.sessionId,
  );

  return res.status(200).json({
    success: true,
    message: "Session revoked successfully",
    data: null,
  });
}

export async function revokeOtherUserSessions(req: Request, res: Response) {
  const count = await sessionService.revokeOtherSessions(
    req.user!.id,
    req.user!.sessionId,
  );

  return res.status(200).json({
    success: true,
    message: "Other sessions revoked successfully",
    data: {
      revokedCount: count,
    },
  });
}
