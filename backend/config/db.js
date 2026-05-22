import mongoose from "mongoose";
import 'dotenv/config';

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("DB CONNECTED");
  } catch (error) {
    console.log("Database Connection Error:", error);
  }
};