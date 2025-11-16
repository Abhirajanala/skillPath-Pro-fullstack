const express = require('express');
const db = require('../database');
const router = express.Router();

// GET all subjects with video count
router.get('/', (req, res) => {
  const query = `
    SELECT s.*, COUNT(p.id) as video_count 
    FROM subjects s 
    LEFT JOIN playlists p ON s.id = p.subject_id 
    GROUP BY s.id
    ORDER BY s.id
  `;
  
  db.query(query, (err, results) => {
    if (err) {
      console.error('❌ Database error:', err);
      return res.status(500).json({ 
        error: 'Failed to fetch subjects',
        details: err.message 
      });
    }
    
    console.log(`✅ Fetched ${results.length} subjects`);
    res.json(results);
  });
});

// GET subject by ID
router.get('/:id', (req, res) => {
  const subjectId = req.params.id;
  
  // Validate subject ID
  if (isNaN(subjectId)) {
    return res.status(400).json({ error: 'Invalid subject ID' });
  }
  
  const query = 'SELECT * FROM subjects WHERE id = ?';
  
  db.query(query, [subjectId], (err, results) => {
    if (err) {
      console.error('❌ Database error:', err);
      return res.status(500).json({ 
        error: 'Failed to fetch subject',
        details: err.message 
      });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ error: 'Subject not found' });
    }
    
    console.log(`✅ Fetched subject: ${results[0].name}`);
    res.json(results[0]);
  });
});

// SEARCH subjects by name or description
router.get('/search/:query', (req, res) => {
  const searchQuery = `%${req.params.query}%`;
  
  const query = `
    SELECT s.*, COUNT(p.id) as video_count 
    FROM subjects s 
    LEFT JOIN playlists p ON s.id = p.subject_id 
    WHERE s.name LIKE ? OR s.description LIKE ?
    GROUP BY s.id
    ORDER BY s.name
  `;
  
  db.query(query, [searchQuery, searchQuery], (err, results) => {
    if (err) {
      console.error('❌ Database error:', err);
      return res.status(500).json({ 
        error: 'Search failed',
        details: err.message 
      });
    }
    
    console.log(`🔍 Search for "${req.params.query}" found ${results.length} subjects`);
    res.json(results);
  });
});

module.exports = router;