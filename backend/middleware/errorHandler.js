const DUPLICATES = {
  email: "An account with this email already exists.",
  bedNumber: "That bed number already exists.",
  doctor: "This doctor already has an appointment at that time.",
  patient: "This patient is already booked or assigned there."
};

// Turns errors into short, safe messages. Details are only logged on the server.
function errorHandler(error, req, res, next) {
  if (error.status && error.status < 500) {
    const message = error.type === "entity.parse.failed" ? "Invalid request body." : error.message;
    return res.status(error.status).json({ message });
  }

  if (error.name === "ValidationError") {
    const first = Object.values(error.errors)[0];
    const message =
      first.kind === "required" ? `Please provide the ${first.path}.`
      : first.name === "CastError" ? `Invalid ${first.path}.`
      : first.message;
    return res.status(400).json({ message });
  }

  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid value in request." });
  }

  if (error.code === 11000) {
    const keys = Object.keys(error.keyPattern || {});
    const field = ["email", "bedNumber", "doctor", "patient"].find(key => keys.includes(key));
    return res.status(409).json({ message: DUPLICATES[field] || "This record already exists." });
  }

  console.error(error);
  res.status(500).json({ message: "Something went wrong on the server." });
}

module.exports = { errorHandler };
