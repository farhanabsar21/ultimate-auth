import { createApp } from "./app";
import { env } from "./config";
import { connectDb } from "./database";
import { logger } from "./common/utils/logger";

async function bootstrap() {
  await connectDb();

  const app = createApp();

  app.listen(env.PORT, () => {
    logger.info(`🚀 Server running at ${env.API_BASE_URL}`);
  });
}

bootstrap().catch((error) => {
  logger.error({ err: error }, "Failed to bootstrap server");
  process.exit(1);
});
