const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema(
  {
    patientId: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    gender: { type: String, required: true, enum: ["Male", "Female", "Other"] },
    age: { type: Number, required: true, min: 0, max: 120 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, trim: true, lowercase: true, default: "" },
    blood: { type: String, enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] },
    condition: { type: String, required: true, trim: true, maxlength: 200 },
    status: { type: String, enum: ["Active", "Pending", "Discharged"], default: "Active" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Patient", patientSchema);
