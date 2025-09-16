// src/routes/reviewRoutes.js
import express from "express";
import { createReview, getReviews } from "../controllers/reviewController.js";

const router = express.Router();

router.post("/", createReview);
router.get("/:targetType/:targetId", getReviews);

export default router;
