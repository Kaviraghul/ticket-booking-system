import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";

const app = express();
const port = Number(process.env.PORT || 4001);
const serviceName = process.env.SERVICE_NAME || "user-service";

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({
    service: serviceName,
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

app.get("/users", (_req, res) => {
  res.json({
    service: serviceName,
    users: [
      { id: "u1", name: "Demo User 1" },
      { id: "u2", name: "Demo User 2" },
    ],
  });
});

app.listen(port, () => {
  console.log(`${serviceName} running on port ${port}`);
});
