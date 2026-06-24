import { Router } from "express";
import { loginUser } from "../controllers/loginController";
import { getUserProfile, registerUser } from "../controllers/userController";
import { authMiddleware } from "../middlewares/authMiddleware";

const serviceName = process.env.SERVICE_NAME || "user-service";
const router = Router();

router.get("/health", (_req, res) => {
  res.status(200).json({
    service: serviceName,
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", authMiddleware, getUserProfile);

export default router;
