import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../errors/unauthorized-error";
import { ForbiddenError } from "../errors/forbidden-error";

export function requireRole(...allowedRoles: string[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new UnauthorizedError("Authentication required"));
    }

    const hasRole = allowedRoles.some((role) => req.user?.roles.includes(role));

    if (!hasRole) {
      return next(new ForbiddenError("Insufficient role"));
    }

    next();
  };
}
