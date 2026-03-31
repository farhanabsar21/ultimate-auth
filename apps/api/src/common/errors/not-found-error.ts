import { StatusCodes } from "http-status-codes";
import { ApiError } from "./api-error";

export class NotFoundError extends ApiError {
  constructor(message = "Resource not found") {
    super(message, StatusCodes.NOT_FOUND);
    this.name = "NotFoundError";
  }
}
