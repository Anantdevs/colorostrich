// src/controllers/hireController.js
import HireRequest from "../models/HireRequest.js";
import User from "../models/User.js";


export const createHireRequest = async (req, res) => {
  try {
    const clientId = req.user?.id;
    if (!clientId) return res.status(401).json({ message: "Unauthorized" });

    const body = req.validatedBody ?? req.body;

    // verify artist exists and is an artist
    const artist = await User.findById(body.artistId).select("role");
    if (!artist) return res.status(404).json({ message: "Artist not found" });
    if (artist.role !== "artist")
      return res.status(400).json({ message: "Target is not an artist" });

    const hire = new HireRequest({
      artist: body.artistId,
      client: clientId,
      title: body.title,
      description: body.description,
      size: body.size,
      medium: body.medium,
      numberOfHeads: body.numberOfHeads,
      deliveryAddress: body.deliveryAddress,
      totalPrice: body.totalPrice,
      currency: body.currency,
      attachments: body.attachments ?? [],
    });

    await hire.save();

    return res
      .status(201)
      .json({ message: "Hire request created", hireRequest: hire });
  } catch (err) {
    console.error("createHireRequest error:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};
