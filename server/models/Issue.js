const mongoose = require("mongoose");
const { STATUS, PRIORITY, URGENCY } = require("../config/constants");

const issueSchema = new mongoose.Schema(
  {
    ticketNumber: { type: String, required: true, unique: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },

    category: { type: String, required: true },
    subcategory: { type: String, default: "" },

    priority: {
      type: String,
      enum: Object.values(PRIORITY),
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(STATUS),
      default: STATUS.NEW,
    },

    urgency: { type: String, enum: Object.values(URGENCY), required: true },
    studentsAffected: { type: String, required: true },

    location: {
      block: { type: String, default: "" },
      building: { type: String, default: "" },
      room: { type: String, default: "" },
    },

    student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    assignedDepartment: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      default: null,
    },
    assignedStaff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    resolutionNotes: { type: String, default: "" },
    workNotes: [
      {
        note: String,
        addedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        createdAt: { type: Date, default: Date.now },
      },
    ],

    image: { type: String, default: "" },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

issueSchema.index({ student: 1, status: 1 });
issueSchema.index({ assignedDepartment: 1, status: 1 });

module.exports = mongoose.model("Issue", issueSchema);
