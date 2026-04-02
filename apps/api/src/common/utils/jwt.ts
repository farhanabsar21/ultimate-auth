import jwt, { Secret, SignOptions } from "jsonwebtoken";
import { env } from "../../config";

type JwtPayload = {
  sub: string;
  sessionId: string;
  type: "access" | "refresh";
};

const accessTokenSecret: Secret = env.JWT_ACCESS_SECRET;
const refreshTokenSecret: Secret = env.JWT_REFRESH_SECRET;

const accessTokenExpiresIn: SignOptions["expiresIn"] =
  env.JWT_ACCESS_EXPIRES_IN as SignOptions["expiresIn"];

const refreshTokenExpiresIn: SignOptions["expiresIn"] =
  env.JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"];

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
    accessTokenSecret,
    {
      expiresIn: accessTokenExpiresIn,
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
    refreshTokenSecret,
    {
      expiresIn: refreshTokenExpiresIn,
    },
  );
}

export function verifyAccessToken(token: string): JwtPayload {
  return jwt.verify(token, accessTokenSecret) as JwtPayload;
}

export function verifyRefreshToken(token: string): JwtPayload {
  return jwt.verify(token, refreshTokenSecret) as JwtPayload;
}
