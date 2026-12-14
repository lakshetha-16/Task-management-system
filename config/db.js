const mongoose = require("mongoose");

/**
 * Connects to MongoDB using the URI from environment variables.
 * Why env variables? Credentials must never be hard-coded or pushed to GitHub.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    // If the database is unreachable the API is useless, so stop cleanly
    // with a readable message instead of a confusing stack trace.
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
