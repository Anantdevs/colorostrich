const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
import paymentRoutes from "./routes/paymentRoutes.js";
import { stripeWebhook } from "./controllers/paymentWebhookController.js";

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/artists", require("./routes/artistRoutes"));
app.use("/api/customers", require("./routes/customerRoutes"));
app.use("/api/requests", require("./routes/requestRoutes"));
app.use("/api/chats", require("./routes/chatRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/payment", paymentRoutes);

// Stripe webhook (needs raw body)
app.post("/webhook", express.raw({ type: "application/json" }), stripeWebhook);
//Testing of API's PORT
// app.post("/test", (req, res) => {
//   console.log("TEST HIT");
//   res.status(200).json({ msg: "Test route working" });
// });
// app.get("/ping", (req, res) => {
//   res.send("pong");
// });

app.get("/", (req, res) => res.send("API Running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
