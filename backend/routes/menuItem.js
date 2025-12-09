import express from "express";
import MenuItem from "../models/MenuItem.js";

const router = express.Router();

// Create a menu item for a restaurant
router.post("/:restaurantId/items", async (req, res) => {
  const { name, description, price } = req.body;
  const { restaurantId } = req.params;

  try {
    if (!name || price === undefined) {
      return res.status(400).json({ error: "Name and price are required" });
    }

    const item = new MenuItem({
      name,
      description,
      price,
      restaurantId
    });

    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all menu items for a restaurant
router.get("/:restaurantId/items", async (req, res) => {
  const { restaurantId } = req.params;

  try {
    const items = await MenuItem.find({ restaurantId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a menu item
router.put("/items/:itemId", async (req, res) => {
  const { itemId } = req.params;
  const { name, description, price } = req.body;

  try {
    const item = await MenuItem.findByIdAndUpdate(
      itemId,
      { name, description, price },
      { new: true }
    );
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete a menu item
router.delete("/items/:itemId", async (req, res) => {
  const { itemId } = req.params;

  try {
    await MenuItem.findByIdAndDelete(itemId);
    res.json({ message: "Menu item deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
