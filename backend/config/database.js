import dns from "dns";
import mongoose from "mongoose";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const connectDB = async () => {
  const atlasUri = process.env.MONGO_URI;
  const localUri = "mongodb://127.0.0.1:27017/student-learning";
  const uri = atlasUri || localUri;

  try {
    if (!atlasUri) {
      console.warn(
        "MONGO_URI is not defined, falling back to local MongoDB at mongodb://127.0.0.1:27017/student-learning"
      );
    }

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    if (atlasUri && (error.message.includes("bad auth") || error.code === 18)) {
      console.error(
        "Atlas authentication failed. Please verify MONGO_URI credentials and Atlas user password."
      );
      console.warn(
        "Attempting local MongoDB fallback at mongodb://127.0.0.1:27017/student-learning"
      );
      try {
        const fallbackConn = await mongoose.connect(localUri, {
          serverSelectionTimeoutMS: 10000,
          socketTimeoutMS: 45000,
          family: 4,
        });
        console.log(
          `MongoDB Connected: ${fallbackConn.connection.host} (local fallback)`
        );
        return;
      } catch (fallbackError) {
        console.error(
          "Local MongoDB fallback failed:",
          fallbackError.message
        );
      }
    }

    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;