import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

export const booleanFromEnv = z
  .string()
  .optional()
  .default("false")
  .transform((value) => value === "true");
