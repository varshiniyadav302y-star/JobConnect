const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  resume: { type: String, required: true },
  jobRole: { type: String, required: true },
  company: { type: String, required: true },
  status: {
  type: String,
  enum: ["Pending", "Shortlisted", "Rejected"],
  default: "Pending",
},
  appliedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Application", applicationSchema);