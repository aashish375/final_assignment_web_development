import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema({
  restaurantId: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant" },
  userName: String,   // Instead of userId, for simplicity
  text: String,
  rating: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Review", reviewSchema);
