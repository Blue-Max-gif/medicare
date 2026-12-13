const mongoose = require("mongoose");

// A single document holding the hospital's details.
const hospitalSchema = new mongoose.Schema({
  _id: { type: String, default: "hospital" },
  name: { type: String, required: true, trim: true, default: "MediCare Hospital" },
  email: { type: String, trim: true, default: "" },
  phone: { type: String, trim: true, default: "" },
  address: { type: String, trim: true, default: "Kenya" }
});

module.exports = mongoose.model("Hospital", hospitalSchema);
