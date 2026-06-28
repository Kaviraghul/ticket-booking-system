import cors from "cors";
import express from "express";

import { env } from "./config/env";
import router from "./routes/Routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    service: env.SERVICE_NAME,
    status: "ok",
    database: "connected",
    timestamp: new Date().toISOString(),
  });
});

app.get("/events", (_req, res) => {
  res.json({
    service: env.SERVICE_NAME,
    events: [
      {
        id: "e1",
        title: "Music Night",
        availableSeats: 120,
      },
      {
        id: "e2",
        title: "Startup Meetup",
        availableSeats: 80,
      },
    ],
  });
});

app.use(router);


export default app;