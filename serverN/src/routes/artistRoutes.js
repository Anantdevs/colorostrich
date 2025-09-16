// src/routes/artistRoutes.js
import express from "express";
import {
  getArtists,
  getArtist,
  followArtist,
  getProjects,
  getDashboard,
} from "../controllers/artistController.js";

const router = express.Router();

router.get("/", getArtists);
router.get("/:id", getArtist);
router.post("/:id/follow", followArtist);
router.get("/:id/projects", getProjects);
router.get("/:id/dashboard/summary", getDashboard);

export default router;
