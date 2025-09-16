import Cart from "../models/Cart.js";

export const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.findOne({ userId }).populate("items.productId");
    res.json(cart || { userId, items: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productType, productId, quantity, price } = req.body;

    let cart = await Cart.findOne({ userId });
    if (!cart) cart = new Cart({ userId, items: [] });

    const existing = cart.items.find(
      (i) => i.productId.toString() === productId
    );
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.items.push({ productType, productId, quantity, price });
    }

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { itemId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.id(itemId);
    if (!item) return res.status(404).json({ message: "Item not found" });

    item.quantity = quantity;
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const removeCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { itemId } = req.params;

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items.id(itemId).remove();
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const applyPromo = async (req, res) => {
  try {
    const { code } = req.body;
    // Simple hardcoded promo example
    if (code === "DISCOUNT10") {
      res.json({ valid: true, discount: 0.1 });
    } else {
      res.json({ valid: false });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const checkout = async (req, res) => {
  try {
    // In real-world → create Order + Payment request
    res.json({ message: "Checkout success (stub)" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
