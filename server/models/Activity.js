const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    issue: { type: mongoose.Schema.Types.ObjectId, ref: "Issue", required: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    action: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

activitySchema.index({ issue: 1, createdAt: 1 });

module.exports = mongoose.model("Activity", activitySchema);
