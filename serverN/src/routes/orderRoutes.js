// src/routes/orderRoutes.js
import express from "express";
import {
  createOrder,
  getOrder,
  getUserOrders,
} from "../controllers/orderController.js";

const router = express.Router();

router.post("/", createOrder);

router.get("/:id", getOrder);

router.get("/", getUserOrders);

export default router;
