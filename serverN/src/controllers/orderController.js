import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const { items, totalAmount, address, paymentMethod, commissionId } =
      req.body;

    const order = await Order.create({
      userId,
      items,
      totalAmount,
      address,
      paymentMethod,
      paymentStatus: "pending",
      commissionId,
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "userId",
      "name email"
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    const userId = req.query.userId || req.user.id;
    const orders = await Order.find({ userId });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
