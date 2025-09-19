import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    avatarUrl: { type: String },
    role: {
      type: String,
      enum: ["artist", "customer", "admin"],
      default: "customer",
    },
    // artist gallery: store multiple images with who uploaded them (owner or admin)
    gallery: [
      {
        url: String,
        publicId: String,
        uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // who uploaded
        createdAt: { type: Date, default: Date.now },
        meta: { type: mongoose.Schema.Types.Mixed }, // width/height/format etc
      },
    ],
    bio: String,
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    following: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);
export default mongoose.model("User", userSchema);
