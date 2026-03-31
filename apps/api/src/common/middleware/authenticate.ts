import { NextFunction, Request, Response } from "express";
import { UnauthorizedError } from "../errors/unauthorized-error";
import { verifyAccessToken } from "../utils/jwt";
import { User } from "../../modules/users/user.model";
import { Role } from "../../modules/roles/role.model";

export async function authenticate(
  req: Request,
  _res: Response,
  next: NextFunction,
) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new UnauthorizedError("Access token missing"));
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return next(new UnauthorizedError("Access token missing"));
  }

  try {
    const payload = verifyAccessToken(token);

    if (payload.type !== "access") {
      return next(new UnauthorizedError("Invalid access token"));
    }

    const user = await User.findById(payload.sub).lean();

    if (!user) {
      return next(new UnauthorizedError("User not found"));
    }

    if (!user.isActive) {
      return next(new UnauthorizedError("Account is inactive"));
    }

    const roles = await Role.find({ _id: { $in: user.roleIds } }).lean();

    const roleNames = roles.map((role) => role.name);
    const rolePermissions = roles.flatMap((role) => role.permissions);
    const permissions = Array.from(
      new Set([...(user.permissionOverrides ?? []), ...rolePermissions]),
    );

    req.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      isEmailVerified: user.isEmailVerified,
      isActive: user.isActive,
      roles: roleNames,
      permissions,
      sessionId: payload.sessionId,
    };

    next();
  } catch {
    return next(new UnauthorizedError("Invalid or expired access token"));
  }
}
