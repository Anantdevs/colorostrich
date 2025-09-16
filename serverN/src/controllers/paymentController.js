export const initiatePayment = async (req, res) => {
  try {
    const { orderId, method, amount } = req.body;
    // Normally -> Create Razorpay/Stripe payment intent
    res.json({ orderId, method, amount, status: "initiated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const verifyPayment = async (req, res) => {
  try {
    const { orderId } = req.body;
    // Normally -> verify payment signature from provider
    res.json({ orderId, status: "success" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getPaymentStatus = async (req, res) => {
  try {
    res.json({ paymentId: req.params.id, status: "success" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
