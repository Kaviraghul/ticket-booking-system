import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT || 4003);
const serviceName = process.env.SERVICE_NAME || "booking-service";

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    service: serviceName,
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

app.post("/bookings", (req, res) => {
  const { userId, eventId, seats } = req.body || {};

  res.status(201).json({
    service: serviceName,
    bookingId: `book_${Date.now()}`,
    userId: userId || "u1",
    eventId: eventId || "e1",
    seats: seats || 1,
    status: "pending",
  });
});

app.listen(port, () => {
  console.log(`${serviceName} running on port ${port}`);
});
