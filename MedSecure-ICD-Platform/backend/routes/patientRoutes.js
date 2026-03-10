const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const readDB = (file) => JSON.parse(fs.readFileSync(path.join(__dirname, '../database/', file)));
const writeDB = (file, data) => fs.writeFileSync(path.join(__dirname, '../database/', file), JSON.stringify(data, null, 2));

// Get all patients (optionally by hospital)
router.get('/', (req, res) => {
  const { hospitalId } = req.query;
  let patients = readDB('patients.json');
  if (hospitalId) patients = patients.filter(p => p.hospitalId === hospitalId);
  res.json(patients);
});

// Get patient by ID
router.get('/:id', (req, res) => {
  const patients = readDB('patients.json');
  const patient = patients.find(p => p.patientId === req.params.id);
  if (!patient) return res.status(404).json({ message: 'Patient not found' });
  res.json(patient);
});

// Update patient status (AI/NLP)
router.post('/:id/status', (req, res) => {
  const { status, dischargeSummary } = req.body;
  let patients = readDB('patients.json');
  const idx = patients.findIndex(p => p.patientId === req.params.id);
  if (idx === -1) return res.status(404).json({ message: 'Patient not found' });
  if (status) patients[idx].status = status;
  if (dischargeSummary) patients[idx].dischargeSummary = dischargeSummary;
  writeDB('patients.json', patients);
  res.json({ message: 'Patient updated', patient: patients[idx] });
});

module.exports = router;
