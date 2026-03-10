const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const readDB = (file) => JSON.parse(fs.readFileSync(path.join(__dirname, '../database/', file)));

// Get all ICD codes
router.get('/', (req, res) => {
  const icd = readDB('icd.json');
  res.json(icd);
});

// Search ICD by keyword or category
router.get('/search', (req, res) => {
  const { q, category } = req.query;
  let icd = readDB('icd.json');
  if (q) icd = icd.filter(d => d.name.toLowerCase().includes(q.toLowerCase()));
  if (category) icd = icd.filter(d => d.category === category);
  res.json(icd);
});

module.exports = router;
