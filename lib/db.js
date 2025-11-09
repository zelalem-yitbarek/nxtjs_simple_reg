import mongoose from "mongoose";

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MongoURL);
    console.log("Connected successfully");
  } catch (err) {
    console.error("Database connection failed:", err);
  }
};

export default connectToDatabase;
