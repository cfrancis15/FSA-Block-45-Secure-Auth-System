import mongoose from 'mongoose';

/**
 * Connect to MongoDB using the URI from environment variables.
 * Exits process if connection fails.
 */
export async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}

