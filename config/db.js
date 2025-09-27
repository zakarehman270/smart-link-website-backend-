// config/db.js
const mongoose = require("mongoose");

const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017";
const dbName = process.env.DB_NAME || "LinkSmart";

let mongooseConnected = false;

const connectToMongoose = async () => {
  if (mongooseConnected) return;
  try {
    await mongoose.connect(mongoURI, {
      dbName,
      // no need for useNewUrlParser/useUnifiedTopology in modern versions
    });
    mongooseConnected = true;
    console.log("✅ Mongoose connected");
  } catch (err) {
    console.error("❌ Mongoose Connection Error:", err.message);
    throw new Error("Failed to connect Mongoose to MongoDB");
  }
};

module.exports = { connectToMongoose };
