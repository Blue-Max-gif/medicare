// Creates the administrator in backend/.env, or resets its password to match .env.
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env"), quiet: true });
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const User = require("../models/User");

async function resetAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters) in backend/.env");
  }

  const email = ADMIN_EMAIL.trim().toLowerCase();
  const user = (await User.findOne({ email })) || new User({ name: ADMIN_NAME || "Administrator", email });
  user.role = "admin";
  user.password = await User.hashPassword(ADMIN_PASSWORD);
  user.tokenVersion = (user.tokenVersion || 0) + 1;
  await user.save();
  console.log(`Administrator ${email} is ready.`);
}

connectDB()
  .then(resetAdmin)
  .catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
