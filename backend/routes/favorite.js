import express from "express";
import Favorite from "../models/Favorite.js";

const router = express.Router();

// Add a restaurant to favorites
router.post("/:restaurantId", async (req, res) => {
  const { userId } = req.body;
  const { restaurantId } = req.params;

  try {
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    // Check if already favorited
    const exists = await Favorite.findOne({ userId, restaurantId });
    if (exists) {
      return res.status(400).json({ error: "Already favorited" });
    }

    const favorite = new Favorite({ userId, restaurantId });
    await favorite.save();
    res.json(favorite);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Remove from favorites
router.delete("/:restaurantId", async (req, res) => {
  const { userId } = req.body;
  const { restaurantId } = req.params;

  try {
    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    await Favorite.findOneAndDelete({ userId, restaurantId });
    res.json({ message: "Removed from favorites" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all favorites for a user
router.get("/user/:userId", async (req, res) => {
  const { userId } = req.params;

  try {
    const favorites = await Favorite.find({ userId }).populate("restaurantId");
    res.json(favorites);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check if a restaurant is favorited by user
router.get("/check/:restaurantId", async (req, res) => {
  const { userId } = req.query;
  const { restaurantId } = req.params;

  try {
    const isFavorited = await Favorite.findOne({ userId, restaurantId });
    res.json({ isFavorited: !!isFavorited });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
