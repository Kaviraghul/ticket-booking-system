import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT || 4002);
const serviceName = process.env.SERVICE_NAME || "events-service";

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    service: serviceName,
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

app.get("/events", (_req, res) => {
  res.json({
    service: serviceName,
    events: [
      { id: "e1", title: "Music Night", availableSeats: 120 },
      { id: "e2", title: "Startup Meetup", availableSeats: 80 },
    ],
  });
});

app.listen(port, () => {
  console.log(`${serviceName} running on port ${port}`);
});
