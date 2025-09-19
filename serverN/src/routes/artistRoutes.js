// src/routes/artistRoutes.js
import express from "express";
import {
  getArtists,
  getArtist,
  followArtist,
  getProjects,
  getDashboard,
} from "../controllers/artistController.js";
import requireAuth from "../middlewares/authMiddleware.js"; // your JWT auth
import upload from "../middlewares/uploadMiddleware.js";
import { uploadArtistImage } from "../controllers/artistUploadController.js";

import { uploadRateLimiter } from "../middlewares/rateLimiter.js";

const router = express.Router();

router.get("/", getArtists);
router.get("/:id", getArtist);
router.post("/:id/follow", followArtist);
router.get("/:id/projects", getProjects);
router.get("/:id/dashboard/summary", getDashboard);

router.post(
  "/:id/upload",
  requireAuth,
  uploadRateLimiter,
  upload.single("file"),
  uploadArtistImage
);

export default router;
