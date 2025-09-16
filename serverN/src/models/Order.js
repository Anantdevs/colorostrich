import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    items: [
      {
        productType: String,
        productId: mongoose.Schema.Types.ObjectId,
        price: Number,
        quantity: Number,
      },
    ],
    totalAmount: Number,
    address: String,
    paymentMethod: String,
    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed"],
      default: "pending",
    },
    commissionId: { type: mongoose.Schema.Types.ObjectId, ref: "Commission" },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
