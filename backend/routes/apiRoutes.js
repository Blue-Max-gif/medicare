const express = require("express");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const { patients, doctors, appointments, beds } = require("../controllers/resources");
const users = require("../controllers/userController");
const { getDashboard } = require("../controllers/dashboardController");
const { getHospital, updateHospital } = require("../controllers/settingsController");

const router = express.Router();

// Everything below needs a signed-in user.
router.use(protect);

// Who may do what. "all" means admin and staff.
function resource(path, controller, { create = "all", update = "all", remove = "admin" } = {}) {
  const guard = who => (who === "admin" ? [adminOnly] : []);
  router.get(path, controller.list);
  router.post(path, ...guard(create), controller.create);
  router.put(`${path}/:id`, ...guard(update), controller.update);
  router.delete(`${path}/:id`, ...guard(remove), controller.remove);
}

resource("/patients", patients);
resource("/appointments", appointments);
resource("/doctors", doctors, { create: "admin", update: "admin" });
resource("/beds", beds, { create: "admin" });

router.get("/dashboard", getDashboard);
router.get("/hospital", getHospital);
router.put("/hospital", adminOnly, updateHospital);

router.get("/users", adminOnly, users.list);
router.post("/users", adminOnly, users.create);
router.delete("/users/:id", adminOnly, users.remove);

module.exports = router;
