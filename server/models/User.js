const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, unique: true, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["artist", "customer", "admin"],
    default: "customer",
  },
  avatar: String,
  location: String,
  joinedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", userSchema);
