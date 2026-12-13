// Adds the sample records from the original screens. Safe to run on an empty database only.
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env"), quiet: true });
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const { nextCode } = require("../models/Counter");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const Bed = require("../models/Bed");
const { createAdmin } = require("./createAdmin");

const pad = number => String(number).padStart(2, "0");
function day(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

async function insert(Model, field, prefix, rows) {
  const created = [];
  for (const row of rows) {
    created.push(await Model.create({ ...row, [field]: await nextCode(field, prefix) }));
  }
  return created;
}

async function seed() {
  await createAdmin();

  const counts = await Promise.all([Patient, Doctor, Appointment, Bed].map(model => model.countDocuments()));
  if (counts.some(Boolean)) {
    console.log("Database already has records. Sample data was not added.");
    return;
  }

  const patients = await insert(Patient, "patientId", "PT", [
    { name: "John Kamau", gender: "Male", age: 28, phone: "0712345678", email: "john@example.com", blood: "O+", condition: "Malaria" },
    { name: "Mary Wanjiku", gender: "Female", age: 34, phone: "0723456789", email: "mary@example.com", blood: "A+", condition: "Flu" },
    { name: "David Otieno", gender: "Male", age: 45, phone: "0734567890", email: "david@example.com", blood: "B+", condition: "Diabetes", status: "Pending" },
    { name: "Grace Achieng", gender: "Female", age: 29, phone: "0745678901", email: "grace@example.com", blood: "AB+", condition: "Checkup" }
  ]);

  const doctors = await insert(Doctor, "doctorId", "DOC", [
    { name: "Dr. James Mwangi", gender: "Male", specialization: "Cardiologist", department: "Cardiology", phone: "0712000001", email: "james@example.com", consultationFee: 2500 },
    { name: "Dr. Sarah Wanjiru", gender: "Female", specialization: "Pediatrician", department: "Pediatrics", phone: "0712000002", email: "sarah@example.com", consultationFee: 2000 },
    { name: "Dr. Peter Otieno", gender: "Male", specialization: "Neurologist", department: "Neurology", phone: "0712000003", email: "peter@example.com", consultationFee: 3000, status: "On Leave" }
  ]);

  const [john, mary, david, grace] = patients;
  const [james, sarah] = doctors;

  await insert(Appointment, "appointmentId", "APT", [
    { patient: john._id, doctor: james._id, date: day(0), time: "09:00", reason: "General Checkup" },
    { patient: mary._id, doctor: sarah._id, date: day(0), time: "10:30", reason: "Dental Consultation" },
    { patient: david._id, doctor: james._id, date: day(1), time: "11:00", reason: "Diabetes Review" },
    { patient: grace._id, doctor: sarah._id, date: day(-1), time: "14:00", reason: "Routine Checkup", status: "Completed" }
  ]);

  await Bed.create([
    { bedNumber: "B-001", ward: "General Ward", patient: john._id, status: "Occupied" },
    { bedNumber: "B-002", ward: "General Ward" },
    { bedNumber: "ICU-001", ward: "ICU", type: "ICU" },
    { bedNumber: "P-001", ward: "Private Ward", type: "Private", status: "Maintenance" },
    { bedNumber: "M-001", ward: "Maternity Ward", type: "Maternity" }
  ]);

  console.log("Sample data added.");
}

connectDB()
  .then(seed)
  .catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
