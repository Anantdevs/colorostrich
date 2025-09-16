// src/controllers/artistController.js
import User from "../models/User.js";
import ArtistProfile from "../models/ArtistProfile.js";

// ✅ Get all artists (search & filter)
export const getArtists = async (req, res) => {
  try {
    // read query params
    const { search = "", category, sort } = req.query;

    // page & limit parsing with defaults and safety
    let page = Number(req.query.page || 1);
    let limit = Number(req.query.limit || 12);

    if (Number.isNaN(page) || page < 1) page = 1;
    if (Number.isNaN(limit) || limit < 1) limit = 12;
    // optional: cap limit to avoid huge responses (safety)
    const MAX_LIMIT = 50;
    if (limit > MAX_LIMIT) limit = MAX_LIMIT;

    // build basic filter: only users with role "artist"
    const filter = { role: "artist" };

    if (search && String(search).trim() !== "") {
      // case-insensitive partial match
      filter.name = { $regex: String(search), $options: "i" };
    }

    // add category filter if you have categories stored on artist
    if (category) {
      // adjust this according to your schema, e.g. artist.category or tags
      filter.category = category;
    }

    // compute skip count
    const skip = (page - 1) * limit;

    // run two queries in parallel:
    // 1) the paged artist list
    // 2) total count matching the filter (for pagination UI)
    const [items, total] = await Promise.all([
      User.find(filter)
        .select("name email avatarUrl bio") // only fields we need
        .sort(sort || "name") // simple sort: by name by default; adjust as needed
        .skip(skip)
        .limit(limit)
        .lean(),
      User.countDocuments(filter),
    ]);

    // respond with a paged structure
    res.json({
      items,
      total,
      page,
      limit,
    });
  } catch (err) {
    console.error("getArtists error:", err);
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get single artist profile
export const getArtist = async (req, res) => {
  try {
    const artist = await ArtistProfile.findOne({
      userId: req.params.id,
    }).populate("userId");

    if (!artist) return res.status(404).json({ message: "Artist not found" });
    res.json(artist);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Follow / unfollow artist
export const followArtist = async (req, res) => {
  try {
    const userId = req.user.id;
    const artistId = req.params.id;

    const user = await User.findById(userId);
    const artist = await User.findById(artistId);

    if (!artist || artist.role !== "artist") {
      return res.status(404).json({ message: "Artist not found" });
    }

    const isFollowing = user.following.includes(artistId);

    if (isFollowing) {
      // unfollow
      user.following.pull(artistId);
      artist.followers.pull(userId);
    } else {
      // follow
      user.following.push(artistId);
      artist.followers.push(userId);
    }

    await user.save();
    await artist.save();

    res.json({ following: !isFollowing });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Get artist projects (dummy hook for now)
export const getProjects = async (req, res) => {
  try {
    // Later connect to Artwork or PastProjects collection
    res.json([{ title: "Sample Project 1" }, { title: "Sample Project 2" }]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ✅ Artist dashboard summary (commissions, sales, reviews)
export const getDashboard = async (req, res) => {
  try {
    const artistId = req.params.id;
    // TODO: aggregate commissions, orders, reviews
    res.json({
      commissions: 12,
      sales: 20,
      rating: 4.8,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
