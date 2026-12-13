const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env"), quiet: true });
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const User = require("../models/User");

async function createAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD (8+ characters) in backend/.env");
  }

  const email = ADMIN_EMAIL.trim().toLowerCase();
  if (await User.findOne({ email })) {
    console.log(`Account ${email} already exists. Nothing changed.`);
    return;
  }

  await User.create({
    name: ADMIN_NAME || "Administrator",
    email,
    role: "admin",
    password: await User.hashPassword(ADMIN_PASSWORD)
  });
  console.log(`Administrator ${email} created.`);
}

module.exports = { createAdmin };

if (require.main === module) {
  connectDB()
    .then(createAdmin)
    .catch(error => {
      console.error(error.message);
      process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
}
