import mongoose from "mongoose";
import { env } from "../config";
import { logger } from "../common/utils/logger";

export async function connectDb(): Promise<void> {
  try {
    await mongoose.connect(env.MONGO_URI);
    logger.info("✅ MongoDB connected");
  } catch (error) {
    logger.error({ err: error }, "❌ Failed to connect to MongoDB");
    process.exit(1);
  }
}
