import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import { API_PREFIX, env } from "./config";
import { apiRoutes } from "./routes";
import { notFound } from "./common/middleware/not-found";
import { errorHandler } from "./common/middleware/error-handler";
import { logger } from "./common/utils/logger";

export function createApp() {
  const app = express();

  app.set("trust proxy", 1);

  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: true,
      methods: ["GET", "POST", "PATCH", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  );

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: "cross-origin" },
    }),
  );

  app.use(morgan("dev"));
  app.use(express.json({ limit: "10kb" }));
  app.use(express.urlencoded({ extended: true, limit: "10kb" }));
  app.use(cookieParser());

  app.get("/", (_req, res) => {
    return res.status(200).json({
      success: true,
      message: "Ultimate Auth API is running",
      data: null,
    });
  });

  app.use(API_PREFIX, apiRoutes);

  app.use(notFound);
  app.use(errorHandler);

  logger.info("Express app configured");

  return app;
}
