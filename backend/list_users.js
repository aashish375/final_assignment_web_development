import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './models/User.js';

dotenv.config();

async function listUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const users = await User.find({}).select('-password').lean();
    console.log('Users found:', users.length);
    console.log(users);
  } catch (err) {
    console.error('Error listing users:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

listUsers();
