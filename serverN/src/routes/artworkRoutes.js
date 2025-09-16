// src/routes/artworkRoutes.js
import express from "express";
import {
  getArtworks,
  getArtwork,
  createArtwork,
  likeArtwork,
  rateArtwork,
} from "../controllers/artworkController.js";

const router = express.Router();

router.get("/", getArtworks);
router.get("/:id", getArtwork);
router.post("/", createArtwork);
router.post("/:id/like", likeArtwork);
router.post("/:id/rating", rateArtwork);

export default router;
