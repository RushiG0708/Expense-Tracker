const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Default to local MongoDB if MONGODB_URI not set
    const mongoURI =
      process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/expense-tracker";

    console.log(
      `🔗 Connecting to MongoDB at: ${mongoURI.replace(
        /\/\/[^:]+:[^@]+@/,
        "//***:***@"
      )}`
    );

    const conn = await mongoose.connect(mongoURI, {
      // These options are for Mongoose v6+ compatibility
      serverSelectionTimeoutMS: 5000, // Timeout after 5 seconds
      socketTimeoutMS: 45000, // Close sockets after 45 seconds of inactivity
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);

    // Handle connection events
    mongoose.connection.on("error", (err) => {
      console.error(`❌ MongoDB connection error: ${err}`);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("⚠️ MongoDB disconnected");
    });

    return conn;
  } catch (error) {
    console.error(`❌ MongoDB Connection Failed: ${error.message}`);

    if (error.name === "MongoServerSelectionError") {
      console.log("\n💡 Troubleshooting Tips:");
      console.log("1. Is MongoDB running? Start it with: mongod");
      console.log("2. For Windows Service: net start MongoDB");
      console.log("3. Check if port 27017 is available");
      console.log(
        '4. Try: mongod --dbpath="C:\\data\\db" in a separate terminal'
      );
    }

    // Don't exit in development, just log error
    if (process.env.NODE_ENV === "production") {
      process.exit(1);
    }

    throw error;
  }
};

module.exports = connectDB;
