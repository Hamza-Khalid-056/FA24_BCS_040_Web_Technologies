const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("Could not connect to MongoDB. Check MONGO_URI in .env and that MongoDB is running.");
    console.error(err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
