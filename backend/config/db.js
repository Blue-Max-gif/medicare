const mongoose = require("mongoose");

// Strips operators such as { "$ne": null } out of query filters.
mongoose.set("sanitizeFilter", true);

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is missing from backend/.env");

  await mongoose.connect(uri, { serverSelectionTimeoutMS: 8000 });
  // Wait for unique indexes, which prevent duplicates and double booking.
  await Promise.all(Object.values(mongoose.models).map(model => model.init()));
}

module.exports = { connectDB };
