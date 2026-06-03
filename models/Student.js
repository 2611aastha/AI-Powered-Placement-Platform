const mongoose = require('mongoose');

const StudentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  rollNo: String,
  branch: String,
  cgpa: Number,
  skills: [String],
  resume: String,
  placementStatus: { type: String, enum: ['not_placed', 'placed', 'pending'], default: 'not_placed' },
  appliedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Job' }]
});

module.exports = mongoose.model('Student', StudentSchema);