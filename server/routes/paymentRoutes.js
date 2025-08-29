import express from "express";
import { createPaymentIntent } from "../controllers/paymentController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Customer initiates payment for an order
router.post("/create-payment-intent", authenticate, createPaymentIntent);

export default router;
