import { Request, Response, Router } from "express";
import { services } from "../config/service";

const router = Router();

router.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    service: "api-gateway",
    status: "ok",
    timestamp: new Date().toISOString(),
    correlationId: req.correlationId,

    services: Object.keys(services),
  });
});

export default router;
