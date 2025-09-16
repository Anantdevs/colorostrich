// src/routes/commissionRoutes.js
import express from "express";
import {
  createCommission,
  getCommission,
  updateCommission,
  getArtistCommissions,
} from "../controllers/commissionController.js";

const router = express.Router();

router.post("/", createCommission);
router.get("/:id", getCommission);
router.patch("/:id", updateCommission);
router.get("/", getArtistCommissions); 

export default router;
