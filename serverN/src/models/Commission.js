import mongoose from "mongoose";

const commissionSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    artistId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    size: String,
    medium: String,
    numberOfHeads: { type: Number, default: 1 },
    referenceImageUrl: String,
    address: String,
    summary: String,
    totalPrice: Number,
    status: {
      type: String,
      enum: ["pending", "in_progress", "completed", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);
export default mongoose.model("Commission", commissionSchema);
