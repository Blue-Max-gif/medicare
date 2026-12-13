// Needs a running MongoDB. Uses (and empties) a separate "medicare_test" database.
const test = require("node:test");
const assert = require("node:assert/strict");

process.env.JWT_SECRET = "test-secret-that-is-at-least-32-characters";
process.env.MONGODB_URI = process.env.TEST_MONGODB_URI || "mongodb://127.0.0.1:27017/medicare_test";

const mongoose = require("mongoose");
const app = require("../app");
const { connectDB } = require("../config/db");
const User = require("../models/User");

let server, base;

async function call(method, url, body, token) {
  const response = await fetch(base + url, {
    method,
    headers: {
      ...(body && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` })
    },
    body: typeof body === "string" ? body : body && JSON.stringify(body)
  });
  const text = await response.text();
  return { status: response.status, body: text ? JSON.parse(text) : null };
}

test.before(async () => {
  if (!process.env.MONGODB_URI.endsWith("_test")) throw new Error("Test database name must end in _test");
  await mongoose.connect(process.env.MONGODB_URI);
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
  await connectDB();
  await User.create({ name: "Admin", email: "admin@test.com", role: "admin", password: await User.hashPassword("admin-pass-1") });
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}/api`;
});

test.after(async () => {
  server.close();
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

test("authentication, roles and record rules", async () => {
  const status = async (expected, ...args) => {
    const result = await call(...args);
    assert.equal(result.status, expected, `${args[0]} ${args[1]} ${JSON.stringify(result.body)}`);
    return result.body;
  };

  await status(401, "GET", "/patients");
  await status(401, "POST", "/auth/register", { name: "x" }); // no public sign-up
  await status(400, "POST", "/auth/login");
  await status(400, "POST", "/auth/login", "{bad json");
  await status(400, "POST", "/auth/login", { email: { $ne: null }, password: "x" });
  await status(401, "POST", "/auth/login", { email: "admin@test.com", password: "wrong-pass" });

  const admin = (await status(200, "POST", "/auth/login", { email: "ADMIN@test.com", password: "admin-pass-1" })).token;

  const newStaff = { name: "Staff", email: "staff@test.com", password: "staff-pass-1" };
  await status(201, "POST", "/users", newStaff, admin);
  await status(409, "POST", "/users", newStaff, admin);
  await status(400, "POST", "/users", { name: "  ", email: "a@b.com", password: "long-enough" }, admin);
  const staff = (await status(200, "POST", "/auth/login", newStaff)).token;
  await status(403, "GET", "/users", null, staff);
  await status(403, "POST", "/doctors", {}, staff);

  const patientData = { name: "Jane", gender: "Female", age: 30, phone: "0700", condition: "Flu", blood: "O+" };
  await status(400, "POST", "/patients", { ...patientData, name: "   " }, staff);
  await status(400, "POST", "/patients", { ...patientData, age: -1 }, staff);
  const jane = await status(201, "POST", "/patients", patientData, staff);
  assert.equal(jane.patientId, "PT001", "failed saves must not use up IDs");
  const john = await status(201, "POST", "/patients", { ...patientData, name: "John" }, staff);

  const doctor = await status(201, "POST", "/doctors", {
    name: "Dr. A", gender: "Male", specialization: "GP", department: "General",
    phone: "0700", email: "a@b.com", consultationFee: 100
  }, admin);

  const slot = { patient: jane._id, doctor: doctor._id, date: "2026-12-20", time: "09:00", reason: "Checkup" };
  const first = await status(201, "POST", "/appointments", slot, staff);
  assert.equal(first.patient.name, "Jane");
  await status(409, "POST", "/appointments", { ...slot, patient: john._id }, staff);
  await status(200, "PUT", `/appointments/${first._id}`, { status: "Cancelled" }, staff);
  await status(201, "POST", "/appointments", { ...slot, patient: john._id }, staff);
  await status(409, "PUT", `/appointments/${first._id}`, { status: "Scheduled" }, staff);
  await status(409, "DELETE", `/patients/${jane._id}`, null, admin);
  await status(409, "DELETE", `/doctors/${doctor._id}`, null, admin);

  await status(400, "POST", "/beds", { bedNumber: "B1", ward: "ICU", status: "Occupied" }, admin);
  await status(400, "POST", "/beds", { bedNumber: "B1", ward: "ICU", patient: jane._id }, admin);
  const bed = await status(201, "POST", "/beds", { bedNumber: "B1", ward: "ICU", status: "Occupied", patient: jane._id }, admin);
  await status(409, "POST", "/beds", { bedNumber: "b1", ward: "ICU" }, admin);
  await status(409, "POST", "/beds", { bedNumber: "B2", ward: "ICU", status: "Occupied", patient: jane._id }, admin);
  await status(409, "PUT", `/patients/${jane._id}`, { status: "Discharged" }, staff);
  await status(409, "DELETE", `/beds/${bed._id}`, null, admin);
  await status(200, "PUT", `/beds/${bed._id}`, { status: "Available", patient: null }, staff);
  await status(204, "DELETE", `/beds/${bed._id}`, null, admin);

  const dashboard = await status(200, "GET", "/dashboard?date=2026-12-20", null, staff);
  assert.equal(dashboard.patients.total, 2);
  assert.equal(dashboard.todaysAppointments.length, 1);

  await status(403, "PUT", "/hospital", { name: "X" }, staff);
  await status(200, "PUT", "/hospital", { name: "X" }, admin);

  const me = await status(200, "PUT", "/auth/profile", { name: "New", role: "admin" }, staff);
  assert.equal(me.user.role, "staff", "staff must not be able to promote themselves");

  await status(400, "PUT", "/auth/password", { currentPassword: "nope", newPassword: "another-pass" }, staff);
  const changed = await status(200, "PUT", "/auth/password", { currentPassword: "staff-pass-1", newPassword: "another-pass" }, staff);
  await status(401, "GET", "/auth/profile", null, staff);
  await status(200, "GET", "/auth/profile", null, changed.token);
  await status(400, "PUT", "/patients/not-an-id", {}, changed.token);
});
