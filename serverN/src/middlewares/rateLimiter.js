// src/middlewares/rateLimiter.js
import rateLimit from "express-rate-limit";

export const uploadRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // max 10 uploads per IP per window
  message: "Too many uploads, please try again later",
});
