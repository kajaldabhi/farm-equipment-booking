const mongoose = require("mongoose");

let isConnected = false;

async function connectDB() {
  if (isConnected && mongoose.connection.readyState === 1) {
    return mongoose.connection.db;
  }

  const rawBaseUrl = process.env.MONGO_URL || "mongodb://127.0.0.1:27017";
  const dbName = process.env.DB_NAME || "farm_equipment_booking";
  
  // Build mongo connection URI
  const mongoUri = process.env.MONGO_URI || (
    rawBaseUrl.endsWith(`/${dbName}`)
      ? rawBaseUrl
      : `${rawBaseUrl.replace(/\/$/, "")}/${dbName}`
  );

  await mongoose.connect(mongoUri);
  isConnected = true;

  console.log(`MongoDB connected successfully via Mongoose (${dbName})`);
  return mongoose.connection.db;
}

function getDB() {
  if (!mongoose.connection || mongoose.connection.readyState !== 1) {
    throw new Error("Database is not connected yet");
  }
  return mongoose.connection.db;
}

module.exports = { connectDB, getDB, mongoose };
