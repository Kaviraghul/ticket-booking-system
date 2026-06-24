import morgan from "morgan";

morgan.token("correlation-id", (req: any) => req.correlationId || "n/a");

export const requestLogger = morgan(
  ":method :url :status :response-time ms cid=:correlation-id",
);
