const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  artist: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  size: String,
  medium: String,
  imageRef: String,
  address: String,
  status: {
    type: String,
    enum: ["pending", "accepted", "rejected", "completed"],
    default: "pending",
  },
  estimatedAmount: Number,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Request", requestSchema);
