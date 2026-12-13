const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env"), quiet: true });

const app = require("./app");
const { connectDB } = require("./config/db");

const PORT = process.env.PORT || 5000;

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error("Please provide a JWT_SECRET of at least 32 characters in backend/.env");
  process.exit(1);
}

connectDB()
  .then(() => {
    app.listen(PORT, error => {
      if (error) throw error;
      console.log(`MediCare backend running on port ${PORT}`);
    });
  })
  .catch(error => {
    console.error("Could not start:", error.message);
    process.exit(1);
  });
