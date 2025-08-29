// routes/requestRoutes.js
const express = require("express");
const router = express.Router();
const Request = require("../models/Request");

// @route POST /api/requests
router.post("/", async (req, res) => {
  try {
    const request = new Request(req.body);
    const saved = await request.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// @route GET /api/requests
router.get("/", async (req, res) => {
  try {
    const requests = await Request.find().populate("customer artist", "name username");
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
