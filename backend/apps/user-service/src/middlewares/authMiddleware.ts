import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: any;
}
export const authMiddleware = (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): void => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    res.status(401).json({
      message: "No token provided",
    });
    return;
  }

  try {
    console.log(
      "JWT_ACCESS_SECRET:",
      process.env.JWT_ACCESS_SECRET
    );

    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET as string,
    );

    console.log("Decoded:", decoded);

    req.user = decoded;

    next();
  } catch (err: any) {
    console.error(
      "JWT Verify Error:",
      err
    );

    res.status(401).json({
      message: "Invalid token",
      error: err.message,
    });
  }
};