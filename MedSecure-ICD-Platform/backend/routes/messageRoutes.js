const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const readDB = (file) => JSON.parse(fs.readFileSync(path.join(__dirname, '../database/', file)));
const writeDB = (file, data) => fs.writeFileSync(path.join(__dirname, '../database/', file), JSON.stringify(data, null, 2));

// Get all messages between doctor and patient
router.get('/', (req, res) => {
  const { doctorId, patientId } = req.query;
  let messages = readDB('messages.json');
  if (doctorId && patientId) {
    messages = messages.filter(m => m.doctorId === doctorId && m.patientId === patientId);
  }
  res.json(messages);
});

// Send message
router.post('/', (req, res) => {
  const { doctorId, patientId, sender, text, voice } = req.body;
  let messages = readDB('messages.json');
  const newMsg = {
    id: Date.now().toString(),
    doctorId,
    patientId,
    sender,
    text,
    voice,
    timestamp: new Date().toISOString(),
  };
  messages.push(newMsg);
  writeDB('messages.json', messages);
  res.json({ message: 'Message sent', msg: newMsg });
});

module.exports = router;
