import { StatusCodes } from "http-status-codes";
import { ApiError } from "./api-error";

export class BadRequestError extends ApiError {
  constructor(
    message = "Bad request",
    errors?: Array<{ field?: string; message: string }>,
  ) {
    super(message, StatusCodes.BAD_REQUEST, errors);
    this.name = "BadRequestError";
  }
}
