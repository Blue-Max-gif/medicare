const express = require("express");
const { rateLimit } = require("express-rate-limit");
const { protect } = require("../middleware/authMiddleware");
const { login, getProfile, updateProfile, changePassword } = require("../controllers/authController");

const router = express.Router();

// Slows down password guessing: 10 failed tries per 15 minutes.
const limiter = () =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message: "Too many attempts. Try again in 15 minutes." }
  });

router.post("/login", limiter(), login);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.put("/password", protect, limiter(), changePassword);

module.exports = router;
