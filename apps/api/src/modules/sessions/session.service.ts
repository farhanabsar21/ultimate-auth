import { Types } from "mongoose";
import { ForbiddenError } from "../../common/errors/forbidden-error";
import { NotFoundError } from "../../common/errors/not-found-error";
import { Session } from "./session.model";
import type { SessionDto } from "./session.types";

function toSessionDto(session: any, currentSessionId?: string): SessionDto {
  return {
    id: session._id.toString(),
    userAgent: session.userAgent,
    ipAddress: session.ipAddress,
    createdAt: session.createdAt.toISOString(),
    updatedAt: session.updatedAt.toISOString(),
    lastUsedAt: session.lastUsedAt?.toISOString(),
    expiresAt: session.expiresAt.toISOString(),
    isRevoked: session.isRevoked,
    isCurrent: currentSessionId
      ? session._id.toString() === currentSessionId
      : false,
  };
}

export async function listUserSessions(
  userId: string,
  currentSessionId?: string,
): Promise<SessionDto[]> {
  const sessions = await Session.find({
    userId: new Types.ObjectId(userId),
  })
    .sort({ createdAt: -1 })
    .lean();

  return sessions.map((session) => toSessionDto(session, currentSessionId));
}

export async function revokeSession(
  userId: string,
  sessionId: string,
  currentSessionId?: string,
): Promise<void> {
  const session = await Session.findById(sessionId);

  if (!session) {
    throw new NotFoundError("Session not found");
  }

  if (session.userId.toString() !== userId) {
    throw new ForbiddenError("You cannot revoke this session");
  }

  if (currentSessionId && session._id.toString() === currentSessionId) {
    throw new ForbiddenError("Use logout to revoke the current session");
  }

  if (!session.isRevoked) {
    session.isRevoked = true;
    session.revokedAt = new Date();
    await session.save();
  }
}

export async function revokeOtherSessions(
  userId: string,
  currentSessionId: string,
): Promise<number> {
  const result = await Session.updateMany(
    {
      userId: new Types.ObjectId(userId),
      _id: { $ne: new Types.ObjectId(currentSessionId) },
      isRevoked: false,
    },
    {
      $set: {
        isRevoked: true,
        revokedAt: new Date(),
      },
    },
  );

  return result.modifiedCount;
}
