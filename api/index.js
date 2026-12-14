// Entry point on Vercel: connects to MongoDB, then hands the request to Express.
const app = require("../backend/app");
const { connectDB } = require("../backend/config/db");

let connection; // reused while the function stays warm

module.exports = async (req, res) => {
  try {
    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
      throw new Error("JWT_SECRET must be set to at least 32 characters.");
    }
    connection ||= connectDB();
    await connection;
  } catch (error) {
    connection = undefined; // try again on the next request
    console.error("Could not start:", error.message);
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ message: "Server setup problem. Check the Vercel logs." }));
  }
  return app(req, res);
};
