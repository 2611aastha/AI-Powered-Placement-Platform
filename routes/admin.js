const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Application = require('../models/Application');
const Job = require('../models/Job');
const Student = require('../models/Student');
const auth = require('../middleware/auth');

router.get('/stats', auth, async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();
    const placed = await Student.countDocuments({ placementStatus: 'placed' });
    res.json({ totalStudents, totalJobs, totalApplications, placed });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.get('/users', auth, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;