import mongoose from "mongoose";


const courseSchema = new mongoose.Schema(
  {
    title: String,
    instructorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    description: String,
    price: Number,
    duration: String,
    level: String,
    medium: String,
    lessons: Number,
    imageUrl: String,
    rating: { type: Number, default: 0 },
    students: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
