import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  location: String,
  image: String,
  averageRating: { type: Number, default: 0 }
});

export default mongoose.model("Restaurant", restaurantSchema);
