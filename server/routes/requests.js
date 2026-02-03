const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const ProjectRequest = require('../models/ProjectRequest');

// @route   POST /api/requests
// @desc    Create a project request (Faculty only)
// @access  Private (Faculty)
router.post('/', auth, authorize(['faculty']), async (req, res) => {
  try {
    const { title, domain, description, expected_deliverables, visibility, department, deadline } = req.body;
    
    const newRequest = new ProjectRequest({
      faculty: req.user.id,
      title,
      domain,
      description,
      expected_deliverables,
      visibility,
      department,
      deadline
    });

    const request = await newRequest.save();
    res.json(request);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/requests
// @desc    Get all project requests (Visible to Students)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    // Logic can be added to filter by visibility/department
    const requests = await ProjectRequest.find().populate('faculty', 'name');
    res.json(requests);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
