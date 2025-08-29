const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET all customers (role = customer)
router.get("/", async (req, res) => {
  try {
    const customers = await User.find({ role: "customer" }).select("-password");
    res.status(200).json(customers);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

// GET a specific customer by ID
router.get("/:id", async (req, res) => {
  try {
    const customer = await User.findById(req.params.id).select("-password");
    if (!customer || customer.role !== "customer") {
      return res.status(404).json({ error: "Customer not found" });
    }
    res.status(200).json(customer);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
