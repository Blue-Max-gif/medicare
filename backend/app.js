const fs = require("fs");
const path = require("path");
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const authRoutes = require("./routes/authRoutes");
const apiRoutes = require("./routes/apiRoutes");
const { errorHandler } = require("./middleware/errorHandler");

const app = express();

// Behind Vercel's proxy, this lets the login limit see each visitor's real address.
if (process.env.VERCEL) app.set("trust proxy", 1);

// upgrade-insecure-requests is off so the built app also works over plain http on a local network.
app.use(helmet({ contentSecurityPolicy: { directives: { upgradeInsecureRequests: null } } }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (req, res) => res.json({ status: "Backend is running successfully" }));
app.use("/api/auth", authRoutes);
app.use("/api", apiRoutes);

// After "npm run build", the backend also serves the frontend.
const dist = path.join(__dirname, "..", "frontend", "dist");
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next();
    res.sendFile(path.join(dist, "index.html"));
  });
}

app.use((req, res) => res.status(404).json({ message: "Not found." }));
app.use(errorHandler);

module.exports = app;
