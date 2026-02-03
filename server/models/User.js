const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'faculty'], required: true },
  department: { type: String }, // e.g., 'CS', 'IT'
  roll_number: { type: String }, // For Students
  employee_id: { type: String }, // For Faculty
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
