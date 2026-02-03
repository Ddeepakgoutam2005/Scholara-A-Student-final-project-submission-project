const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const Submission = require('../models/Submission');
const multer = require('multer');

// Configure Multer for PDF uploads (Memory storage for now, normally Disk or S3)
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// AI Analysis Stub Function
const performAIAnalysis = async (fileBuffer, submissionContext = {}) => {
  // TODO: Call actual AI Service (OpenAI/Gemini)
  // Logic to simulate checking against "submissionContext" (the original proposal)

  // Calculating scores based on random simulation for demo purposes
  const getScore = () => Math.floor(Math.random() * (100 - 60 + 1) + 60);
  const sections = ['introduction', 'literature_review', 'methodology', 'results', 'conclusion', 'references'];
  
  const sectionAnalysis = {};
  let totalSectionScore = 0;

  sections.forEach(sec => {
    const isPresent = Math.random() > 0.1; // 90% chance section exists
    const score = isPresent ? getScore() : 0;
    totalSectionScore += score;
    
    sectionAnalysis[sec] = {
      present: isPresent,
      score: score,
      feedback: isPresent ? `Good content in ${sec}.` : `Missing ${sec} section.`
    };
  });

  const alignmentScore = getScore();
  const qualityScore = Math.round(totalSectionScore / sections.length);
  const finalGrade = Math.round((qualityScore * 0.6) + (alignmentScore * 0.4));

  return {
    sections: sectionAnalysis,
    quality_score: qualityScore,
    alignment_score: alignmentScore, // Alignment with original proposal
    final_grade_percentage: finalGrade,
    student_feedback: `Your project scored ${finalGrade}%. ${qualityScore < 70 ? "Focus on improving section depth." : "Great job!"}`,
    faculty_feedback: `AI Alignment Score: ${alignmentScore}. Quality Score: ${qualityScore}. Recommended for review.`
  };
};

// @route   POST /api/submissions
// @desc    Create a project idea submission
// @access  Private (Student)
router.post('/', auth, authorize(['student']), async (req, res) => {
  try {
    const { request_id, title, description, abstract, objectives, proposed_methodology, technology_stack, team_members } = req.body;
    
    const newSubmission = new Submission({
      student: req.user.id,
      project_request: request_id,
      title,
      description, // Optional now if other fields are used
      abstract,
      objectives,
      proposed_methodology,
      technology_stack,
      team_members,
      status: 'pending'
    });

    const submission = await newSubmission.save();
    res.json(submission);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET /api/submissions
// @desc    Get submissions (Faculty sees all/relevant, Student sees own)
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    let submissions;
    if (req.user.role === 'student') {
      submissions = await Submission.find({ student: req.user.id }).populate('project_request', 'title');
    } else {
      // Faculty: view all or filter by their requests (simplified to all for now)
      submissions = await Submission.find().populate('student', 'name').populate('project_request', 'title');
    }
    res.json(submissions);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   PUT /api/submissions/:id/status
// @desc    Update submission status (Faculty)
// @access  Private (Faculty)
router.put('/:id/status', auth, authorize(['faculty']), async (req, res) => {
  try {
    const { status, comment } = req.body;
    const submission = await Submission.findById(req.params.id);

    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    submission.status = status;
    if (comment) {
      submission.faculty_comments.push({ comment });
    }

    await submission.save();
    res.json(submission);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/submissions/:id/upload
// @desc    Upload PDF version
// @access  Private (Student)
router.post('/:id/upload', auth, authorize(['student']), upload.single('pdf'), async (req, res) => {
  try {
    const submission = await Submission.findById(req.params.id);
    if (!submission) {
      return res.status(404).json({ message: 'Submission not found' });
    }

    if (submission.student.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    if (submission.status !== 'approved') {
      return res.status(400).json({ message: 'Project idea must be approved before uploading final report.' });
    }

    // In a real app, upload req.file to Cloud (AWS S3/Cloudinary) and get URL
    // Here we simulate a URL
    const fileUrl = `http://localhost:5000/uploads/${Date.now()}_${req.file.originalname}`;

    // Handle Versioning
    // Mark previous versions as inactive
    submission.versions.forEach(v => v.is_active = false);

    // AI Analysis
    // Pass submission details for alignment check
    const submissionContext = {
        title: submission.title,
        abstract: submission.abstract,
        objectives: submission.objectives
    };
    const aiResults = await performAIAnalysis(req.file.buffer, submissionContext);

    // Create new version
    const newVersion = {
      version_number: submission.versions.length + 1,
      file_url: fileUrl,
      is_active: true,
      ai_analysis: aiResults
    };

    submission.versions.push(newVersion);
    submission.updated_at = Date.now();
    
    await submission.save();
    res.json(submission);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
