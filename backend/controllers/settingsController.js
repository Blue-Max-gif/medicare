const Hospital = require("../models/Hospital");
const { pick } = require("../utils/helpers");

const loadHospital = async () => (await Hospital.findById("hospital")) || new Hospital();

const getHospital = async (req, res) => {
  res.json(await loadHospital());
};

const updateHospital = async (req, res) => {
  const hospital = await loadHospital();
  hospital.set(pick(req.body, ["name", "email", "phone", "address"]));
  await hospital.save();
  res.json(hospital);
};

module.exports = { getHospital, updateHospital };
