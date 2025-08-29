// routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const orderController = require("../controllers/orderController");

router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  orderController.handleStripeWebhook
);

// @route POST /api/orders
router.post("/", async (req, res) => {
  try {
    const order = new Order(req.body);
    const saved = await order.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// @route GET /api/orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().populate("buyer artist", "name username");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
