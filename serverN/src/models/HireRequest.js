// src/models/HireRequest.js
import mongoose from "mongoose";

const hireRequestSchema = new mongoose.Schema(
  {
    artist: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    size: { type: String },
    medium: { type: String },
    numberOfHeads: { type: Number, default: 1 },
    deliveryAddress: { type: String },
    totalPrice: { type: Number, default: 0 },
    currency: { type: String, default: "INR" },
    attachments: [
      {
        url: String,
        publicId: String,
      },
    ],
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "rejected",
        "in_progress",
        "completed",
        "cancelled",
      ],
      default: "pending",
      index: true,
    },
    meta: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

export default mongoose.model("HireRequest", hireRequestSchema);
