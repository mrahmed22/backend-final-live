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
const authRoutes = require('./routes/auth');
const assessmentRoutes = require('./routes/assessment');
const chatbotRoutes = require('./routes/chatbot');
const roadmapRoutes = require('./routes/roadmap');
const scholarshipRoutes = require('./routes/scholarships');

app.use('/api/auth', authRoutes);
app.use('/api/assessment', assessmentRoutes);
app.use('/api/chatbot', chatbotRoutes);
app.use('/api/roadmap', roadmapRoutes);
app.use('/api/scholarships', scholarshipRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB Connected successfully'))
  .catch(err => console.log('❌ MongoDB Error:', err));

const PORT = Number(process.env.PORT) || 5000;

if (typeof PORT !== 'number' || Number.isNaN(PORT) || PORT < 0 || PORT >= 65536) {
  console.error(`Invalid PORT in environment: ${process.env.PORT}`);
  process.exit(1);
}

const server = app.listen(PORT, () => {
  console.log('🚀 Server starting...');
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📡 API test: http://localhost:${PORT}/api/test`);
  console.log(`📀 Database: ${process.env.MONGODB_URI}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Set PORT in .env or stop the process using this port.`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});