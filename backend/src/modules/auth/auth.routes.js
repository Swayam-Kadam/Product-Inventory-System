import { Router } from "express";
import authController from "./auth.controller.js";
import validate from "../../common/middlewares/validate.middleware.js";
import { authenticate } from "../../common/middlewares/auth.middleware.js";
import { authLimiter } from "../../common/middlewares/rateLimit.middleware.js";
import { registerDto } from "./dto/register.dto.js";
import { loginDto } from "./dto/login.dto.js";

const router = Router();

router.post(
  "/register",
  authLimiter,
  validate(registerDto),
  authController.register
);
router.post("/login", authLimiter, validate(loginDto), authController.login);
router.get("/me", authenticate, authController.me);

export default router;
