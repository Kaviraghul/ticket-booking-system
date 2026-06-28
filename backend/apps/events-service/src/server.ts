import app from "./app";
import { connectDatabase } from "./config/database";
import { env } from "./config/env";
import { logger } from "@ticket-booking/shared";

async function bootstrap() {
  try {
    await connectDatabase();

    app.listen(env.PORT, () => {
      logger.info(`🚀 ${env.SERVICE_NAME} running on port ${env.PORT}`);
    });
  } catch (error) {
    logger.error("❌ Application startup failed.");
    process.exit(1);
  }
}

bootstrap();