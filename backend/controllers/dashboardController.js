const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const Bed = require("../models/Bed");

async function countByStatus(Model) {
  const groups = await Model.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
  const result = { total: 0 };
  for (const group of groups) {
    result[group._id] = group.count;
    result.total += group.count;
  }
  return result;
}

const getDashboard = async (req, res) => {
  // The browser sends its own local date, so "today" matches the user's time zone.
  const today = /^\d{4}-\d{2}-\d{2}$/.test(req.query.date)
    ? String(req.query.date)
    : new Date().toISOString().slice(0, 10);

  const [patients, doctors, appointments, beds, recentPatients, todaysAppointments] = await Promise.all([
    countByStatus(Patient),
    countByStatus(Doctor),
    countByStatus(Appointment),
    countByStatus(Bed),
    Patient.find().sort({ createdAt: -1 }).limit(5),
    Appointment.find({ date: today, status: "Scheduled" })
      .sort({ time: 1 })
      .populate("patient", "name")
      .populate("doctor", "name")
  ]);

  res.json({ patients, doctors, appointments, beds, recentPatients, todaysAppointments });
};

module.exports = { getDashboard };
