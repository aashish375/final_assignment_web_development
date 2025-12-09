import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Restaurant from '../models/Restaurant.js';
import Review from '../models/Review.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/test';

async function run() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to DB');

    // aggregate avg rating grouped by restaurantId
    const agg = await Review.aggregate([
      { $group: { _id: '$restaurantId', avgRating: { $avg: '$rating' } } }
    ]);

    for (const a of agg) {
      const id = a._id;
      const avg = Number(a.avgRating.toFixed(1));
      await Restaurant.findByIdAndUpdate(id, { averageRating: avg });
      console.log('Updated', id.toString(), avg);
    }

    console.log('Done');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
