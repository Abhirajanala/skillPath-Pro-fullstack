const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 SkillPath Pro Backend is running!',
    endpoints: {
      subjects: '/api/subjects',
      playlists: '/api/playlists/:subjectId',
      search: {
        subjects: '/api/subjects/search/:query',
        videos: '/api/playlists/search/:query'
      }
    }
  });
});

// Routes
app.use('/api/subjects', require('./routes/subjects'));
app.use('/api/playlists', require('./routes/playlists'));

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: err.message 
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🎯 Server running on http://localhost:${PORT}`);
  console.log(`📚 API Documentation available at http://localhost:${PORT}`);
});