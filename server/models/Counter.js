const mongoose = require("mongoose");

// Used to atomically generate sequential, unique ticket numbers (CC-1001, CC-1002, ...)
const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 1000 },
});

module.exports = mongoose.model("Counter", counterSchema);
