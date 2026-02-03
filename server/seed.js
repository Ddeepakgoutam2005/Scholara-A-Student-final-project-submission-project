const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const ProjectRequest = require('./models/ProjectRequest');

dotenv.config();

// Use MONGO_URI from env if available, otherwise fallback to local
const LOCAL_MONGO_URI = 'mongodb://localhost:27017/student_project_system';
const MONGO_URI = process.env.MONGO_URI || LOCAL_MONGO_URI;

const seedData = async () => {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${MONGO_URI === LOCAL_MONGO_URI ? 'Local' : 'Atlas/Remote'}`);

    // Clear existing data (optional, be careful in prod)
    // await User.deleteMany({});
    // await ProjectRequest.deleteMany({});

    // 1. Create Faculty
    const facultyEmail = 'faculty@example.com';
    let faculty = await User.findOne({ email: facultyEmail });
    
    if (!faculty) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password123', salt);
      
      faculty = new User({
        name: 'Dr. John Smith',
        email: facultyEmail,
        password: hashedPassword,
        role: 'faculty',
        department: 'Computer Science',
        employee_id: 'FAC-001'
      });
      await faculty.save();
      console.log('Faculty created');
    } else {
      console.log('Faculty already exists');
    }

    // 2. Create Student
    const studentEmail = 'student@example.com';
    let student = await User.findOne({ email: studentEmail });

    if (!student) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('password123', salt);

      student = new User({
        name: 'Alice Johnson',
        email: studentEmail,
        password: hashedPassword,
        role: 'student',
        department: 'Computer Science',
        roll_number: 'CS-2024-001'
      });
      await student.save();
      console.log('Student created');
    } else {
      console.log('Student already exists');
    }

    // 3. Create a Sample Project Request
    const requestTitle = 'AI-based Attendance System';
    let request = await ProjectRequest.findOne({ title: requestTitle });

    if (!request && faculty) {
      request = new ProjectRequest({
        faculty: faculty._id,
        title: requestTitle,
        domain: 'Artificial Intelligence',
        description: 'Develop a system to mark attendance using face recognition.',
        expected_deliverables: 'Web App, Model Weights, Documentation',
        visibility: 'public',
        deadline: new Date('2024-12-31')
      });
      await request.save();
      console.log('Project Request created');
    } else {
        console.log('Project Request already exists');
    }

    console.log('Seeding completed.');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
