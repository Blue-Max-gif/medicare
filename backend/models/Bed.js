const mongoose = require("mongoose");

const bedSchema = new mongoose.Schema(
  {
    bedNumber: { type: String, required: true, unique: true, trim: true, uppercase: true, maxlength: 20 },
    ward: {
      type: String,
      required: true,
      enum: ["General Ward", "ICU", "Private Ward", "Maternity Ward", "Paediatric Ward", "Surgical Ward"]
    },
    type: { type: String, enum: ["Standard", "ICU", "Private", "Maternity", "Paediatric"], default: "Standard" },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", default: null },
    status: { type: String, enum: ["Available", "Occupied", "Maintenance"], default: "Available" }
  },
  { timestamps: true }
);

// One patient can only be in one bed.
bedSchema.index({ patient: 1 }, { unique: true, partialFilterExpression: { patient: { $type: "objectId" } } });

bedSchema.pre("validate", function () {
  if (this.status === "Occupied" && !this.patient) {
    this.invalidate("patient", "An occupied bed needs a patient.");
  }
  if (this.status !== "Occupied" && this.patient) {
    this.invalidate("patient", "Only an occupied bed can have a patient.");
  }
});

module.exports = mongoose.model("Bed", bedSchema);
