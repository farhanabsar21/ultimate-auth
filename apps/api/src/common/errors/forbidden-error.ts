import { StatusCodes } from "http-status-codes";
import { ApiError } from "./api-error";

export class ForbiddenError extends ApiError {
  constructor(message = "Forbidden") {
    super(message, StatusCodes.FORBIDDEN);
    this.name = "ForbiddenError";
  }
}
