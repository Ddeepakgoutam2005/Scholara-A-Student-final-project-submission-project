const mongoose = require('mongoose');

const ProjectRequestSchema = new mongoose.Schema({
  faculty: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  domain: { type: String, required: true }, // e.g., 'Web Development', 'AI'
  description: { type: String, required: true },
  expected_deliverables: { type: String }, // New field
  visibility: { type: String, enum: ['public', 'department'], default: 'public' },
  department: { type: String }, // Required if visibility is department
  deadline: { type: Date },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ProjectRequest', ProjectRequestSchema);
