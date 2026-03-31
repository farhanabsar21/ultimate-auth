import { StatusCodes } from "http-status-codes";
import { ApiError } from "./api-error";

export class UnauthorizedError extends ApiError {
  constructor(message = "Unauthorized") {
    super(message, StatusCodes.UNAUTHORIZED);
    this.name = "UnauthorizedError";
  }
}
