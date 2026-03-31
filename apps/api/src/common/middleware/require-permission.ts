import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../errors/unauthorized-error";
import { ForbiddenError } from "../errors/forbidden-error";

export function requirePermission(...requiredPermissions: string[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new UnauthorizedError("Authentication required"));
    }

    const hasAllPermissions = requiredPermissions.every((permission) =>
      req.user?.permissions.includes(permission),
    );

    if (!hasAllPermissions) {
      return next(new ForbiddenError("Insufficient permissions"));
    }

    next();
  };
}
