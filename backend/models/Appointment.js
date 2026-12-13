const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    appointmentId: { type: String, required: true, unique: true },
    patient: { type: mongoose.Schema.Types.ObjectId, ref: "Patient", required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    // Stored as plain text so time zones never shift the day.
    date: { type: String, required: true, match: [/^\d{4}-\d{2}-\d{2}$/, "Enter a valid date."] },
    time: { type: String, required: true, match: [/^([01]\d|2[0-3]):[0-5]\d$/, "Enter a valid time."] },
    reason: { type: String, required: true, trim: true, maxlength: 200 },
    status: { type: String, enum: ["Scheduled", "Completed", "Cancelled"], default: "Scheduled" },
    // False for cancelled appointments, which frees the time slot.
    holdsSlot: { type: Boolean, default: true }
  },
  { timestamps: true }
);

appointmentSchema.pre("validate", function () {
  this.holdsSlot = this.status !== "Cancelled";
});

// The database itself refuses to book a doctor or patient twice at the same time.
const activeOnly = { unique: true, partialFilterExpression: { holdsSlot: true } };
appointmentSchema.index({ doctor: 1, date: 1, time: 1 }, activeOnly);
appointmentSchema.index({ patient: 1, date: 1, time: 1 }, activeOnly);

module.exports = mongoose.model("Appointment", appointmentSchema);
