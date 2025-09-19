import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import morgan from "morgan";

import authRoutes from "./routes/authRoutes.js";
import artworkRoutes from "./routes/artworkRoutes.js";
import artistRoutes from "./routes/artistRoutes.js";
import comissionRoutes from "./routes/commissionRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import hireRoutes from "./routes/hireRoutes.js";

dotenv.config();

const app = express();
// Middlewares

app.use(cors());
app.use(express.json());
const router = express.Router();

app.use(morgan("dev"));

app.use("/api/auth", authRoutes); //done
app.use("/api/artists", artistRoutes);
app.use("/api/artwork", artworkRoutes);
app.use("/api/comission", comissionRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/products", productRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/orders", orderRoutes);

app.use("/api", userRoutes);
app.use("/api/hire", hireRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// DB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error", err));

export default app;
