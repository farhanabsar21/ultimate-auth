import { Response } from "express";
import { env } from "../../config";

const COOKIE_PATH = "/api/v1/auth";
const COOKIE_MAX_AGE = 1000 * 60 * 60 * 24 * 7;

function getCookieOptions() {
  return {
    httpOnly: true,
    secure: env.COOKIE_SECURE,
    sameSite: env.COOKIE_SAME_SITE,
    ...(env.COOKIE_DOMAIN ? { domain: env.COOKIE_DOMAIN } : {}),
    path: COOKIE_PATH,
  } as const;
}

export function setRefreshTokenCookie(res: Response, token: string) {
  res.cookie(env.COOKIE_NAME, token, {
    ...getCookieOptions(),
    maxAge: COOKIE_MAX_AGE,
  });
}

export function clearRefreshTokenCookie(res: Response) {
  res.clearCookie(env.COOKIE_NAME, getCookieOptions());
}
