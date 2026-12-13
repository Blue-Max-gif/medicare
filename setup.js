// Creates backend/.env with a random secret, if it does not exist yet.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const target = path.join(__dirname, "backend", ".env");

if (fs.existsSync(target)) {
  console.log("backend/.env already exists. Nothing changed.");
} else {
  const template = fs.readFileSync(`${target}.example`, "utf8");
  const secret = crypto.randomBytes(48).toString("hex");
  fs.writeFileSync(target, template.replace(/^JWT_SECRET=.*$/m, `JWT_SECRET=${secret}`));
  console.log("Created backend/.env. Now set ADMIN_EMAIL and ADMIN_PASSWORD in it.");
}
