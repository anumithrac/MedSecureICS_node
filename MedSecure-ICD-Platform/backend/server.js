const express = require('express');
const cors = require('cors');
const session = require('express-session');
const bcrypt = require('bcrypt');
const fs = require('fs');
const path = require('path');

const authRoutes = require('./routes/authRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const patientRoutes = require('./routes/patientRoutes');
const icdRoutes = require('./routes/icdRoutes');
const messageRoutes = require('./routes/messageRoutes');

const app = express();
const PORT = 5000;

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(
  session({
    secret: 'medsecure_secret',
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 60 * 60 * 1000 }, // 1 hour
  })
);

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/icd', icdRoutes);
app.use('/api/messages', messageRoutes);

// Live hospital monitoring stats
app.get('/api/stats', (req, res) => {
  const hospitals = JSON.parse(fs.readFileSync(path.join(__dirname, 'database/hospitals.json')));
  const doctors = JSON.parse(fs.readFileSync(path.join(__dirname, 'database/doctors.json')));
  const patients = JSON.parse(fs.readFileSync(path.join(__dirname, 'database/patients.json')));
  const totalHospitals = hospitals.length;
  const totalDoctors = doctors.length;
  const totalPatients = patients.length;
  const criticalPatients = patients.filter(p => p.status === 'critical').length;
  const recoveredPatients = patients.filter(p => p.status === 'recovered').length;
  res.json({ totalHospitals, totalDoctors, totalPatients, criticalPatients, recoveredPatients });
});

app.listen(PORT, () => {
  console.log(`MedSecure ICD backend running on port ${PORT}`);
});
