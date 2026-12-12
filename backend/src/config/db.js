import mongoose from "mongoose";
import config from "./index.js";

const connectDB = async () => {
  const conn = await mongoose.connect(config.mongodbUri);
  console.log(`MongoDB connected: ${conn.connection.host}`);
};

export default connectDB;
