const express = require('express');
const router = express.Router();
const Company = require('../models/Company');
const auth = require('../middleware/auth');

router.post('/profile', auth, async (req, res) => {
  try {
    const profile = await Company.findOneAndUpdate(
      { user: req.user.id },
      { ...req.body, user: req.user.id },
      { upsert: true, new: true }
    );
    res.json(profile);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const companies = await Company.find().populate('user', 'name email');
    res.json(companies);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;