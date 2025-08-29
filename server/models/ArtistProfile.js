const mongoose = require("mongoose");

const artistProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  category: String,
  bio: String,
  followers: { type: Number, default: 0 },
  following: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  portfolio: [String], // Cloudinary URLs
  forSale: [
    {
      image: String,
      price: Number,
      title: String,
      description: String,
      sold: { type: Boolean, default: false },
    },
  ],
  rank: { type: Number, default: 999 },
});

module.exports = mongoose.model("ArtistProfile", artistProfileSchema);
