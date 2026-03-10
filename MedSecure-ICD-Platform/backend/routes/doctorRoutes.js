const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const readDB = (file) => JSON.parse(fs.readFileSync(path.join(__dirname, '../database/', file)));

// Get all doctors (optionally by hospital)
router.get('/', (req, res) => {
  const { hospitalId } = req.query;
  let doctors = readDB('doctors.json');
  if (hospitalId) doctors = doctors.filter(d => d.hospitalId === hospitalId);
  res.json(doctors);
});

// Get doctor by ID
router.get('/:id', (req, res) => {
  const doctors = readDB('doctors.json');
  const doctor = doctors.find(d => d.doctorId === req.params.id);
  if (!doctor) return res.status(404).json({ message: 'Doctor not found' });
  res.json(doctor);
});

// Get patients for doctor
router.get('/:id/patients', (req, res) => {
  const patients = readDB('patients.json');
  const doctorPatients = patients.filter(p => p.doctorId === req.params.id);
  res.json(doctorPatients);
});

module.exports = router;
