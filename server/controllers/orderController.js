const stripe = require("../utils/stripeConfig");
const Order = require("../models/Order");
const ArtistProfile = require("../models/ArtistProfile");

exports.createCheckoutSession = async (req, res) => {
  try {
    const { artistId, artworkId } = req.body;
    const customerId = req.user._id;

    // Get artist and artwork
    const artist = await ArtistProfile.findById(artistId);
    if (!artist) return res.status(404).json({ error: "Artist not found" });

    const artwork = artist.forSale.id(artworkId);
    if (!artwork) return res.status(404).json({ error: "Artwork not found" });

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: artwork.title,
              images: [artwork.image],
            },
            unit_amount: Math.round(artwork.price * 100),
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
    });

    // Create order in DB (status = pending)
    const newOrder = await Order.create({
      customer: customerId,
      artist: artist.user,
      artwork: {
        image: artwork.image,
        title: artwork.title,
        price: artwork.price,
      },
      status: "pending",
    });

    res.json({ id: session.id, orderId: newOrder._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
exports.handleStripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata?.orderId;

    if (orderId) {
      await Order.findByIdAndUpdate(orderId, {
        status: "paid",
        paymentIntentId: session.payment_intent,
      });
    }
  }

  res.json({ received: true });
};
