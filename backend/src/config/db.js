import mongoose from "mongoose";
import { ENV } from "../config/env.js"

export const connectDB = async () => {
  try {
    if (!ENV.MONGO_URI) return console.error("MONGO URI not found")

    const conn = await mongoose.connect(ENV.MONGO_URI);
    console.log("Database Connected Succesfully");
  } catch (error) {
    console.error(error);
    throw error
  }
};