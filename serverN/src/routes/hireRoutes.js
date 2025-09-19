// src/routes/hireRoutes.js
import express from "express";
import { createHireRequest } from "../controllers/hireController.js";
import requireAuth from "../middlewares/authMiddleware.js";
import { validateBody } from "../middlewares/validateBody.js";
import { createHireSchema } from "../validators/hireValidator.js";

const router = express.Router();

// POST /api/hire
router.post(
  "/",
  requireAuth,
  validateBody(createHireSchema),
  createHireRequest
);

export default router;
