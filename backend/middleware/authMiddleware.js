const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  const header = req.headers.authorization || "";
  let decoded;

  try {
    if (!header.startsWith("Bearer ")) throw new Error("missing token");
    decoded = jwt.verify(header.slice(7), process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch {
    return res.status(401).json({ message: "Please sign in again." });
  }

  // Read the user each time, so deleted accounts and role changes apply at once.
  const user = await User.findById(decoded.id);
  if (!user || user.tokenVersion !== decoded.version) {
    return res.status(401).json({ message: "Please sign in again." });
  }

  req.user = user;
  next();
};

const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Only an administrator can do this." });
  }
  next();
};

module.exports = { protect, adminOnly };
