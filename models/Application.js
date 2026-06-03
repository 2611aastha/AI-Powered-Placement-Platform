const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
  job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  status: { type: String, enum: ['applied', 'shortlisted', 'interviewed', 'selected', 'rejected'], default: 'applied' },
  appliedAt: { type: Date, default: Date.now },
  notes: String
});

module.exports = mongoose.model('Application', ApplicationSchema);