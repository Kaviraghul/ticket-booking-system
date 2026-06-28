import mongoose from "mongoose";
import { logger } from "@ticket-booking/shared";

export const connectDatabase = async (): Promise<void> => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);

    logger.info("✅ Connected to Event service DB");
  } catch (error) {
    logger.error("❌ Failed to connect to MongoDB");
    logger.error(error);

    throw error;
  }
};