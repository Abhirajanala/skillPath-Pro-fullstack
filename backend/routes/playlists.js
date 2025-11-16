const express = require('express');
const db = require('../database');
const router = express.Router();

// GET all videos for a subject
router.get('/:subjectId', (req, res) => {
  const subjectId = req.params.subjectId;
  
  // Validate subject ID
  if (isNaN(subjectId)) {
    return res.status(400).json({ error: 'Invalid subject ID' });
  }
  
  const query = `
    SELECT p.*, s.name as subject_name 
    FROM playlists p 
    JOIN subjects s ON p.subject_id = s.id 
    WHERE p.subject_id = ? 
    ORDER BY p.order_index ASC
  `;
  
  db.query(query, [subjectId], (err, results) => {
    if (err) {
      console.error('❌ Database error:', err);
      return res.status(500).json({ 
        error: 'Failed to fetch playlist',
        details: err.message 
      });
    }
    
    console.log(`✅ Fetched ${results.length} videos for subject ${subjectId}`);
    res.json(results);
  });
});

// SEARCH videos across all subjects
router.get('/search/:query', (req, res) => {
  const searchQuery = `%${req.params.query}%`;
  
  const query = `
    SELECT p.*, s.name as subject_name 
    FROM playlists p 
    JOIN subjects s ON p.subject_id = s.id 
    WHERE p.title LIKE ? OR p.description LIKE ?
    ORDER BY s.name, p.order_index
  `;
  
  db.query(query, [searchQuery, searchQuery], (err, results) => {
    if (err) {
      console.error('❌ Database error:', err);
      return res.status(500).json({ 
        error: 'Search failed',
        details: err.message 
      });
    }
    
    console.log(`🔍 Video search for "${req.params.query}" found ${results.length} videos`);
    res.json(results);
  });
});

// GET video by ID
router.get('/video/:videoId', (req, res) => {
  const videoId = req.params.videoId;
  
  // Validate video ID
  if (isNaN(videoId)) {
    return res.status(400).json({ error: 'Invalid video ID' });
  }
  
  const query = `
    SELECT p.*, s.name as subject_name 
    FROM playlists p 
    JOIN subjects s ON p.subject_id = s.id 
    WHERE p.id = ?
  `;
  
  db.query(query, [videoId], (err, results) => {
    if (err) {
      console.error('❌ Database error:', err);
      return res.status(500).json({ 
        error: 'Failed to fetch video',
        details: err.message 
      });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Video not found' });
    }
    
    console.log(`✅ Fetched video: ${results[0].title}`);
    res.json(results[0]);
  });
});

module.exports = router;