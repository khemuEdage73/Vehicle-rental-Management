import mongoose from "mongoose";

const connectToDB = async () => {
  try {
    const mongo_uri = process.env.MONGO_URI;
    if (!mongo_uri) {
      throw new Error("MONGO_URI is not defined");
    }

    await mongoose.connect(mongo_uri);

    console.log("Connected to DB successfully");
  } catch (error) {
    console.error("Connection to db failed",error);
  }
};

export default connectToDB;
