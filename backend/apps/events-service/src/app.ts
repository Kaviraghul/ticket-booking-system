import express from "express";
import cors from "cors";
import router from "./routes/Routes";
import { errorHandler } from "@ticket-booking/shared";

const app = express();

app.use(cors());

app.use(express.json());

app.use(router);

app.use(errorHandler); // order is important after the router it should come

export default app;