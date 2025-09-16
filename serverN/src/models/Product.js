import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    category: String,
    subcategory: String,
    price: Number,
    stock: Number,
    brand: String,
    images: [String],
    description: String,
    rating: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
