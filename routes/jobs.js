const express = require('express');
const router = express.Router();
const Job = require('../models/Job');
const auth = require('../middleware/auth');

// Get all open jobs
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find({ status: 'open' }).populate('company', 'companyName industry');
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Post a new job (company only)
router.post('/', auth, async (req, res) => {
  try {
    const job = new Job({ ...req.body, company: req.user.id });
    await job.save();
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// Get job by ID
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('company');
    res.json(job);
  } catch (err) {
    res.status(404).json({ msg: 'Job not found' });
  }
});

module.exports = router;