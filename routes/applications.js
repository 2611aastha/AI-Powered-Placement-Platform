const express = require('express');
const router = express.Router();
const Application = require('../models/Application');
const auth = require('../middleware/auth');

// Apply to a job
router.post('/', auth, async (req, res) => {
  try {
    const { jobId } = req.body;
    const existing = await Application.findOne({ student: req.user.id, job: jobId });
    if (existing) return res.status(400).json({ msg: 'Already applied' });

    const app = new Application({ student: req.user.id, job: jobId });
    await app.save();
    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get all applications for a student
router.get('/my', auth, async (req, res) => {
  try {
    const apps = await Application.find({ student: req.user.id }).populate('job');
    res.json(apps);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Update application status (company/admin)
router.put('/:id', auth, async (req, res) => {
  try {
    const app = await Application.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(app);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;