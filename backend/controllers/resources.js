const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const Bed = require("../models/Bed");
const { crudController } = require("./crudController");
const { HttpError } = require("../utils/helpers");

const patients = crudController({
  Model: Patient,
  code: { field: "patientId", prefix: "PT" },
  fields: ["name", "gender", "age", "phone", "email", "blood", "condition", "status"],
  beforeSave: async patient => {
    if (patient.status === "Discharged" && (await Bed.exists({ patient: patient._id }))) {
      throw new HttpError(409, "Free this patient's bed before discharging them.");
    }
  },
  beforeDelete: async patient => {
    if (await Appointment.exists({ patient: patient._id })) {
      throw new HttpError(409, "This patient has appointments. Mark them Discharged instead.");
    }
    if (await Bed.exists({ patient: patient._id })) {
      throw new HttpError(409, "Free this patient's bed first.");
    }
  }
});

const doctors = crudController({
  Model: Doctor,
  code: { field: "doctorId", prefix: "DOC" },
  fields: ["name", "gender", "specialization", "department", "phone", "email", "consultationFee", "status"],
  beforeDelete: async doctor => {
    if (await Appointment.exists({ doctor: doctor._id })) {
      throw new HttpError(409, "This doctor has appointments. Mark them Unavailable instead.");
    }
  }
});

const appointments = crudController({
  Model: Appointment,
  code: { field: "appointmentId", prefix: "APT" },
  fields: ["patient", "doctor", "date", "time", "reason", "status"],
  sort: { date: -1, time: -1 },
  populate: [
    { path: "patient", select: "name patientId" },
    { path: "doctor", select: "name doctorId" }
  ],
  beforeSave: async appointment => {
    // Only check links that are new or changed, so old records stay editable.
    if (appointment.isModified("patient") && appointment.patient) {
      if (!(await Patient.exists({ _id: appointment.patient }))) throw new HttpError(400, "Patient not found.");
    }
    if (appointment.isModified("doctor") && appointment.doctor) {
      const doctor = await Doctor.findById(appointment.doctor);
      if (!doctor) throw new HttpError(400, "Doctor not found.");
      if (doctor.status !== "Available" && appointment.status === "Scheduled") {
        throw new HttpError(409, `${doctor.name} is ${doctor.status.toLowerCase()}.`);
      }
    }
  }
});

const beds = crudController({
  Model: Bed,
  fields: ["bedNumber", "ward", "type", "patient", "status"],
  sort: { bedNumber: 1 },
  populate: [{ path: "patient", select: "name patientId" }],
  beforeSave: async bed => {
    if (bed.isModified("patient") && bed.patient) {
      const patient = await Patient.findById(bed.patient);
      if (!patient) throw new HttpError(400, "Patient not found.");
      if (patient.status === "Discharged") throw new HttpError(409, "This patient has been discharged.");
    }
  },
  beforeDelete: async bed => {
    if (bed.status === "Occupied") throw new HttpError(409, "Free this bed before deleting it.");
  }
});

module.exports = { patients, doctors, appointments, beds };
