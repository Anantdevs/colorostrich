import Artwork from "../models/Artwork.js";

export const getArtworks = async (req, res) => {
  try {
    const { category, tag } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (tag) filter.tags = tag;

    const artworks = await Artwork.find(filter).populate("artistId", "name");
    res.json(artworks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id).populate(
      "artistId",
      "name"
    );
    if (!artwork) return res.status(404).json({ message: "Artwork not found" });
    res.json(artwork);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createArtwork = async (req, res) => {
  try {
    const { title, description, category, price, imageUrl, tags } = req.body;
    const artistId = req.user.id;

    const artwork = await Artwork.create({
      artistId,
      title,
      description,
      category,
      price,
      imageUrl,
      tags,
    });

    res.status(201).json(artwork);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const likeArtwork = async (req, res) => {
  try {
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) return res.status(404).json({ message: "Artwork not found" });

    artwork.likes += 1;
    await artwork.save();
    res.json({ message: "Artwork liked", likes: artwork.likes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const rateArtwork = async (req, res) => {
  try {
    const { rating } = req.body;
    const artwork = await Artwork.findById(req.params.id);
    if (!artwork) return res.status(404).json({ message: "Artwork not found" });

    artwork.rating = (artwork.rating + rating) / 2; // naive avg, refine later
    await artwork.save();
    res.json({ message: "Rating added", rating: artwork.rating });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
