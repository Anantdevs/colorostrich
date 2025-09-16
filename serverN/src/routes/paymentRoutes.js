// src/routes/paymentRoutes.js
import express from "express";
import {
  initiatePayment,
  verifyPayment,
  getPaymentStatus,
} from "../controllers/paymentController.js";

const router = express.Router();

router.post("/initiate", initiatePayment);
router.post("/verify", verifyPayment);
router.get("/:id/status", getPaymentStatus);

export default router;
