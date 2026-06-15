import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT || 4004);
const serviceName = process.env.SERVICE_NAME || "payment-service";

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    service: serviceName,
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

app.post("/payments", (req, res) => {
  const { bookingId, amount } = req.body || {};

  res.status(201).json({
    service: serviceName,
    paymentId: `pay_${Date.now()}`,
    bookingId: bookingId || null,
    amount: amount || 0,
    status: "created",
  });
});

app.listen(port, () => {
  console.log(`${serviceName} running on port ${port}`);
});
