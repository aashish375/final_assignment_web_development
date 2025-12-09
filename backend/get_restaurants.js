import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Restaurant from './models/Restaurant.js';

dotenv.config();

async function listRestaurants() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const restaurants = await Restaurant.find({}).limit(1).lean();
    console.log('Restaurants:', JSON.stringify(restaurants, null, 2));
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

listRestaurants();
