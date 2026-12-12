import rateLimit from "express-rate-limit";
import config from "../../config/index.js";

export const globalLimiter = rateLimit({
  windowMs: config.throttle.ttlMs,
  max: config.throttle.limit,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests, please try again later",
    data: null,
  },
});

export const authLimiter = rateLimit({
  windowMs: config.throttle.ttlMs,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many auth attempts, please try again later",
    data: null,
  },
});
