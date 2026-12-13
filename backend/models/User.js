const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [EMAIL, "Enter a valid email address."]
    },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["admin", "staff"], default: "staff" },
    // Increased on password change, which signs out older sessions.
    tokenVersion: { type: Number, default: 0 },
    notifications: {
      appointments: { type: Boolean, default: true },
      patients: { type: Boolean, default: true },
      reports: { type: Boolean, default: false },
      system: { type: Boolean, default: true }
    },
    preferences: {
      dateFormat: {
        type: String,
        enum: ["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"],
        default: "DD/MM/YYYY"
      },
      theme: { type: String, enum: ["Light", "Dark"], default: "Light" }
    }
  },
  { timestamps: true }
);

userSchema.statics.hashPassword = function (password) {
  if (typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
    const error = new Error("Password must be 8 to 72 characters.");
    error.status = 400;
    throw error;
  }
  return bcrypt.hash(password, 12);
};

userSchema.methods.toSafeObject = function () {
  return {
    id: this.id,
    name: this.name,
    email: this.email,
    role: this.role,
    notifications: this.notifications,
    preferences: this.preferences
  };
};

module.exports = mongoose.model("User", userSchema);
