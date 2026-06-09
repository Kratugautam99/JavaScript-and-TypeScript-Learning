import mongoose from "mongoose";

let isConnected = false; // Prevent multiple connections in dev/hot reload

const connectDb = async () => {
  if (isConnected) {
    console.log("✅ MongoDB already connected");
    return;
  }

  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("❌ MONGO_URI is not defined in environment variables");
  }

  try {
    const conn = await mongoose.connect(uri);
    isConnected = true;
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    throw error;
  }
};

export default connectDb;
