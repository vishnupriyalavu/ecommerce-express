import mongoose from "mongoose";

export const connectDB = async (uri: string) => {
  try {
    await mongoose.connect(uri);
    console.log(" MongoDB Connected");
  } catch (error) {
    console.error(" DB Connection Failed", error);
    process.exit(1);
  }
};