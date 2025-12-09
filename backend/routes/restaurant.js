import express from "express";
import Restaurant from "../models/Restaurant.js";
import Review from "../models/Review.js";

const router = express.Router();

// Get all restaurants
router.get("/", async (req, res) => {
  const { q } = req.query;
  try {
    const restaurants = await Restaurant.find(
      q ? { name: { $regex: q, $options: "i" } } : {}
    );
    
    // Add review count and average rating for each restaurant
    const restaurantsWithReviews = await Promise.all(
      restaurants.map(async (restaurant) => {
        const reviewCount = await Review.countDocuments({ restaurantId: restaurant._id });
        // compute average rating
        const agg = await Review.aggregate([
          { $match: { restaurantId: restaurant._id } },
          { $group: { _id: null, avgRating: { $avg: "$rating" } } }
        ]);
        const averageRating = agg && agg.length > 0 && agg[0].avgRating ? Number(agg[0].avgRating.toFixed(1)) : 0;
        return {
          ...restaurant.toObject(),
          reviewCount,
          averageRating
        };
      })
    );

    res.json(restaurantsWithReviews);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single restaurant with reviews
router.get("/:id", async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);
    const reviews = await Review.find({ restaurantId: req.params.id });
    res.json({ restaurant, reviews });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Post a review (no auth)
router.post("/:id/reviews", async (req, res) => {
  const { userName, text, rating } = req.body; // userName instead of userId
  try {
    const review = new Review({
      restaurantId: req.params.id,
      userName,
      text,
      rating
    });
    await review.save();
    // Recompute average rating and store on Restaurant document for faster reads
    const agg = await Review.aggregate([
      { $match: { restaurantId: review.restaurantId } },
      { $group: { _id: null, avgRating: { $avg: "$rating" } } }
    ]);
    const averageRating = agg && agg.length > 0 && agg[0].avgRating ? Number(agg[0].avgRating.toFixed(1)) : 0;
    await Restaurant.findByIdAndUpdate(req.params.id, { averageRating });

    res.json({ review, averageRating });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
