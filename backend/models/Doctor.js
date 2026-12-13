const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    doctorId: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    gender: { type: String, required: true, enum: ["Male", "Female", "Other"] },
    specialization: { type: String, required: true, trim: true, maxlength: 100 },
    department: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, required: true, trim: true, lowercase: true },
    consultationFee: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["Available", "On Leave", "Unavailable"], default: "Available" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);
