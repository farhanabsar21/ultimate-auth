import { Request, Response, NextFunction } from "express";
import { NotFoundError } from "../errors/not-found-error";

export function notFound(_req: Request, _res: Response, next: NextFunction) {
  next(new NotFoundError("Route not found"));
}
