const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { HttpError, pick } = require("../utils/helpers");

const signToken = user =>
  jwt.sign({ id: user.id, version: user.tokenVersion }, process.env.JWT_SECRET, { expiresIn: "1d" });

const login = async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
    throw new HttpError(400, "Please provide email and password.");
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new HttpError(401, "Invalid email or password.");
  }

  res.json({ token: signToken(user), user: user.toSafeObject() });
};

const getProfile = (req, res) => {
  res.json({ user: req.user.toSafeObject() });
};

const updateProfile = async (req, res) => {
  const data = pick(req.body, ["name", "email", "notifications", "preferences"]);
  req.user.set(data);
  await req.user.save();
  res.json({ user: req.user.toSafeObject() });
};

const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  const user = await User.findById(req.user._id).select("+password");

  if (typeof currentPassword !== "string" || !(await bcrypt.compare(currentPassword, user.password))) {
    throw new HttpError(400, "Current password is incorrect.");
  }

  user.password = await User.hashPassword(newPassword);
  user.tokenVersion += 1;
  await user.save();

  // A fresh token keeps this device signed in.
  res.json({ message: "Password changed.", token: signToken(user) });
};

module.exports = { login, getProfile, updateProfile, changePassword };
