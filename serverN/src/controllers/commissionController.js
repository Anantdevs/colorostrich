import Commission from "../models/Commission.js";

export const createCommission = async (req, res) => {
  try {
    const {
      artistId,
      size,
      medium,
      numberOfHeads,
      referenceImageUrl,
      address,
      summary,
      totalPrice,
    } = req.body;
    const customerId = req.user.id;

    const commission = await Commission.create({
      customerId,
      artistId,
      size,
      medium,
      numberOfHeads,
      referenceImageUrl,
      address,
      summary,
      totalPrice,
    });

    res.status(201).json(commission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getCommission = async (req, res) => {
  try {
    const commission = await Commission.findById(req.params.id).populate(
      "artistId customerId",
      "name email"
    );
    if (!commission) return res.status(404).json({ message: "Not found" });
    res.json(commission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateCommission = async (req, res) => {
  try {
    const commission = await Commission.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!commission) return res.status(404).json({ message: "Not found" });
    res.json(commission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getArtistCommissions = async (req, res) => {
  try {
    const { artistId } = req.query;
    const commissions = await Commission.find({ artistId });
    res.json(commissions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
