const mongoose = require('mongoose');

const VersionSchema = new mongoose.Schema({
  version_number: { type: Number, required: true },
  file_url: { type: String, required: true },
  uploaded_at: { type: Date, default: Date.now },
  is_active: { type: Boolean, default: true },
  // AI Analysis Results stored here for this version
  ai_analysis: {
    sections: {
      introduction: { present: Boolean, score: Number, feedback: String },
      literature_review: { present: Boolean, score: Number, feedback: String },
      methodology: { present: Boolean, score: Number, feedback: String },
      results: { present: Boolean, score: Number, feedback: String },
      conclusion: { present: Boolean, score: Number, feedback: String },
      references: { present: Boolean, score: Number, feedback: String }
    },
    quality_score: { type: Number }, // Technical depth, grammar, etc.
    alignment_score: { type: Number }, // Alignment with proposal
    final_grade_percentage: { type: Number },
    student_feedback: { type: String },
    faculty_feedback: { type: String }
  }
});

const SubmissionSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  project_request: { type: mongoose.Schema.Types.ObjectId, ref: 'ProjectRequest' }, // Optional: can be open topic
  title: { type: String, required: true },
  abstract: { type: String },
  objectives: { type: String },
  proposed_methodology: { type: String },
  technology_stack: { type: String },
  team_members: { type: String }, // Comma separated or JSON string
  description: { type: String }, // Kept for backward compatibility or general summary
  status: { 
    type: String, 
    enum: ['pending', 'approved', 'rejected', 'changes_requested', 'submitted'], 
    default: 'pending' 
  },
  faculty_comments: [{
    comment: String,
    date: { type: Date, default: Date.now }
  }],
  versions: [VersionSchema], // PDF Versions
  created_at: { type: Date, default: Date.now },
  updated_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Submission', SubmissionSchema);
