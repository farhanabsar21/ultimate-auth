import jwt from "jsonwebtoken";
import { env } from "../../config";

type JwtPayload = {
  sub: string;
  sessionId: string;
  type: "access" | "refresh";
};

export function signAccessToken(payload: {
  userId: string;
  sessionId: string;
}): string {
  return jwt.sign(
    {
      sub: payload.userId,
      sessionId: payload.sessionId,
      type: "access",
    },
    env.JWT_ACCESS_SECRET,
    {
      expiresIn: env.JWT_ACCESS_EXPIRES_IN,
    },
  );
}

export function signRefreshToken(payload: {
  userId: string;
  sessionId: string;
}): string {
  return jwt.sign(
    {
      sub: payload.userId,
      sessionId: payload.sessionId,
      type: "refresh",
    },
    env.JWT_REFRESH_SECRET,
    {
      expiresIn: env.JWT_REFRESH_EXPIRES_IN,
    },
  );
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as JwtPayload;
}
