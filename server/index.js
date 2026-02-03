const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('API is running...');
});
app.use('/api/auth', require('./routes/auth'));
app.use('/api/requests', require('./routes/requests'));
app.use('/api/submissions', require('./routes/submissions'));

// Database Connection
const PORT = process.env.PORT || 5000;

// Use MONGO_URI from env if available, otherwise fallback to local
const LOCAL_MONGO_URI = 'mongodb://localhost:27017/student_project_system';
const MONGO_URI = process.env.MONGO_URI || LOCAL_MONGO_URI;

console.log(`Attempting to connect to MongoDB...`);

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log(`MongoDB Connected: ${MONGO_URI === LOCAL_MONGO_URI ? 'Local' : 'Atlas/Remote'}`);
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})
.catch(err => {
  console.error('MongoDB Connection Error:', err);
  // Optional: If Atlas fails, try local automatically (advanced fallback)
  if (MONGO_URI !== LOCAL_MONGO_URI) {
     console.log('Falling back to local MongoDB...');
     mongoose.connect(LOCAL_MONGO_URI)
       .then(() => {
         console.log('MongoDB Connected: Local (Fallback)');
         app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
       })
       .catch(localErr => console.error('Local MongoDB also failed:', localErr));
  }
});
