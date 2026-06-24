import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes";

const app = express();
const port = Number(process.env.PORT || 4001);
const serviceName = process.env.SERVICE_NAME || "user-service";

app.use(cors());
app.use(express.json());

app.use((req, _res, next) => {
  console.log(req.method, req.originalUrl);
  console.log(req.body);
  next();
});

app.use("/", userRoutes);

mongoose
  .connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
      console.log(`${serviceName} running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });
