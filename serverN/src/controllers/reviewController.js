import Review from "../models/Review.js";

export const createReview = async (req, res) => {
  try {
    const { targetType, targetId, rating, comment } = req.body;
    const userId = req.user.id;

    const review = await Review.create({
      userId,
      targetType,
      targetId,
      rating,
      comment,
    });
    res.status(201).json(review);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getReviews = async (req, res) => {
  try {
    const { targetType, targetId } = req.params;
    const reviews = await Review.find({ targetType, targetId }).populate(
      "userId",
      "name"
    );
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
