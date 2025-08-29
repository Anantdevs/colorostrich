import { stripe } from "../config/stripe.js";
import Order from "../models/Order.js"; // assuming you have an Order model

export const createPaymentIntent = async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    // Amount should be in smallest currency unit (paise for INR, cents for USD)
    const paymentIntent = await stripe.paymentIntents.create({
      amount: order.totalPrice * 100,
      currency: "inr", // change if needed
      metadata: {
        orderId: order._id.toString(),
        artistId: order.artist.toString(),
        customerId: order.customer.toString(),
      },
    });

    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    });
  } catch (error) {
    console.error("Stripe Payment Error:", error);
    res.status(500).json({ error: "Payment creation failed" });
  }
};
