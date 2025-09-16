import mongoose from "mongoose";

const artistProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    specialties: [String],
    awards: [String],
    education: String,
    languages: [String],
    location: String,
    stats: {
      followersCount: { type: Number, default: 0 },
      likesCount: { type: Number, default: 0 },
      salesCount: { type: Number, default: 0 },
      rating: { type: Number, default: 0 },
    },
    rank: Number,
  },
  { timestamps: true }
);

export default mongoose.model("ArtistProfile", artistProfileSchema);
