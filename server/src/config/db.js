import mongoose from "mongoose";

/**
 * Connects Mongoose to MongoDB using process.env.MONGO_URI.
 * Fails fast if MONGO_URI is not configured.
 */
export async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    throw new Error("MONGO_URI is missing in environment configuration.");
  }

  await mongoose.connect(mongoUri);
  console.log("Connected to MongoDB");
}
