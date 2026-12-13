const User = require("../models/User");
const { HttpError } = require("../utils/helpers");

const list = async (req, res) => {
  const users = await User.find().sort({ createdAt: 1 });
  res.json(users.map(user => user.toSafeObject()));
};

// Only administrators reach this. There is no public sign-up.
const create = async (req, res) => {
  const { name, email, password, role } = req.body || {};
  const user = await User.create({
    name,
    email,
    role,
    password: await User.hashPassword(password)
  });
  res.status(201).json(user.toSafeObject());
};

const remove = async (req, res) => {
  // This also guarantees at least one administrator always remains.
  if (req.params.id === req.user.id) throw new HttpError(400, "You cannot delete your own account.");
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) throw new HttpError(404, "User not found.");
  res.status(204).end();
};

module.exports = { list, create, remove };
