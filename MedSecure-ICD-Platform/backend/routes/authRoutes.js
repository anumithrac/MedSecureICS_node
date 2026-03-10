const express = require('express');
const bcrypt = require('bcrypt');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Helper to read JSON DB
const readDB = (file) => JSON.parse(fs.readFileSync(path.join(__dirname, '../database/', file)));

// Login route for all roles
router.post('/login', async (req, res) => {
  const { username, password, role } = req.body;
  let dbFile = '';
  if (role === 'hospital') dbFile = 'hospitals.json';
  else if (role === 'doctor') dbFile = 'doctors.json';
  else if (role === 'patient') dbFile = 'patients.json';
  else return res.status(400).json({ message: 'Invalid role' });
  const users = readDB(dbFile);
  const user = users.find(u => u.username === username);
  if (!user) return res.status(401).json({ message: 'User not found' });
  if (role === 'patient' && user.status === 'deceased') return res.status(403).json({ message: 'Account blocked (deceased)' });
  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Invalid password' });
  req.session.user = { id: user[role + 'Id'], role };
  res.json({ message: 'Login successful', user });
});

// Logout
router.post('/logout', (req, res) => {
  req.session.destroy();
  res.json({ message: 'Logged out' });
});

module.exports = router;
