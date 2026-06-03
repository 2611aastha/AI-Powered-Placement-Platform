const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  try {
    const students = await Student.find().populate('user', 'name email');
    res.json(students);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.post('/profile', auth, async (req, res) => {
  try {
    const profile = await Student.findOneAndUpdate(
      { user: req.user.id },
      { ...req.body, user: req.user.id },
      { upsert: true, new: true }
    );
    res.json(profile);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.get('/profile', auth, async (req, res) => {
  try {
    const profile = await Student.findOne({ user: req.user.id }).populate('user', 'name email');
    res.json(profile);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;