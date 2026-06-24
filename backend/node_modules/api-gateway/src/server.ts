import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";
import helmet from "helmet";
import { services } from "./config/service";
import { correlationIdMiddleware } from "./middleware/correlationId";
import { rateLimiter } from "./middleware/rateLimiter";
import { requestLogger } from "./middleware/requestLogger";
import { createServiceProxy } from "./proxy/createProxy";
import healthRoutes from "./routes/healthRoutes";

const app = express();

const port = Number(process.env.PORT || 4000);

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
    credentials: true,
  }),
);

app.use(express.json());

app.use(rateLimiter);

app.use(correlationIdMiddleware);

app.use(requestLogger);

app.use((req, _res, next) => {
  console.log(`[Gateway] ${req.method} ${req.originalUrl}`);

  next();
});

app.use(healthRoutes);

app.use("/api/users", createServiceProxy("/api/users", services.users));

app.use("/api/events", createServiceProxy("/api/events", services.events));

app.use("/api/bookings", createServiceProxy("/api/bookings", services.bookings));

app.use("/api/payments", createServiceProxy("/api/payments", services.payments));

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    correlationId: req.correlationId,
  });
});

app.listen(port, () => {
  console.log(`API Gateway running on port ${port}`);
  console.table(services);
});