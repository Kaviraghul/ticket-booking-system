import dotenv from "dotenv";

dotenv.config();

export const env = {
  PORT: Number(process.env.PORT) || 4002,
  SERVICE_NAME: process.env.SERVICE_NAME || "events-service",
  MONGO_URI: process.env.MONGO_URI as string,
};