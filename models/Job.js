const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
  title: { type: String, required: true },
  description: String,
  eligibility: { minCGPA: Number, branches: [String] },
  salary: String,
  location: String,
  deadline: Date,
  type: { type: String, enum: ['full-time', 'internship', 'part-time'], default: 'full-time' },
  status: { type: String, enum: ['open', 'closed'], default: 'open' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Job', JobSchema);