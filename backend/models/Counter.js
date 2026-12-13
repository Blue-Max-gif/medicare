const mongoose = require("mongoose");

const counterSchema = new mongoose.Schema({
  _id: String,
  seq: { type: Number, default: 0 }
});

const Counter = mongoose.model("Counter", counterSchema);

// Returns readable IDs such as PT001, DOC002, APT003.
async function nextCode(name, prefix) {
  const counter = await Counter.findOneAndUpdate(
    { _id: name },
    { $inc: { seq: 1 } },
    { returnDocument: "after", upsert: true }
  );
  return prefix + String(counter.seq).padStart(3, "0");
}

module.exports = { Counter, nextCode };
