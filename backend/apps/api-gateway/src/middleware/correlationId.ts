import crypto from "crypto";
import { NextFunction, Request, Response } from "express";

export const correlationIdMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const incomingId = req.headers["x-correlation-id"];

  req.correlationId =
    typeof incomingId === "string" && incomingId.trim()
      ? incomingId
      : crypto.randomUUID();

  res.setHeader("x-correlation-id", req.correlationId);

  next();
};
