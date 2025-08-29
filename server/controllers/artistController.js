const ArtistProfile = require("../models/ArtistProfile");
const cloudinary = require("../utils/cloudinaryConfig");
const streamifier = require("streamifier");

// POST /api/artists
exports.createArtistProfile = async (req, res) => {
  try {
    const newProfile = new ArtistProfile(req.body);
    const saved = await newProfile.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET /api/artists
exports.getAllArtists = async (req, res) => {
  try {
    const artists = await ArtistProfile.find().populate(
      "user",
      "name username avatar"
    );
    res.json(artists);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// GET /api/artists/:id
exports.getArtistById = async (req, res) => {
  try {
    const artist = await ArtistProfile.findById(req.params.id).populate("user");
    if (!artist) return res.status(404).json({ error: "Artist not found" });
    res.json(artist);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

// PUT /api/artists/:id
exports.updateArtistProfile = async (req, res) => {
  try {
    const updated = await ArtistProfile.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Update failed" });
  }
};

// Helper function for streaming upload
const streamUpload = (req, folderName) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: folderName },
      (error, result) => {
        if (result) resolve(result);
        else reject(error);
      }
    );
    streamifier.createReadStream(req.file.buffer).pipe(stream);
  });
};

// POST /api/artists/upload-portfolio
exports.uploadPortfolioImage = async (req, res) => {
  try {
    const userId = req.user._id;
    const result = await streamUpload(req, "portfolio_images");

    const artist = await ArtistProfile.findOne({ user: userId });
    if (!artist) return res.status(404).json({ error: "Artist not found" });

    artist.portfolio.push(result.secure_url);
    await artist.save();

    res.status(200).json({
      message: "Portfolio image uploaded",
      url: result.secure_url,
      portfolio: artist.portfolio,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/artists/upload-forSale
exports.uploadForSaleImage = async (req, res) => {
  try {
    const userId = req.user._id;
    const { title, price } = req.body;

    if (!title || !price) {
      return res.status(400).json({ error: "Title and price are required" });
    }

    const result = await streamUpload(req, "forsale_images");

    const artist = await ArtistProfile.findOne({ user: userId });
    if (!artist) return res.status(404).json({ error: "Artist not found" });

    artist.forSale.push({
      image: result.secure_url,
      title,
      price,
    });

    await artist.save();

    res.status(200).json({
      message: "Artwork added for sale",
      artwork: {
        image: result.secure_url,
        title,
        price,
      },
      forSale: artist.forSale,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
