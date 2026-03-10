# MedSecure ICD Platform

A full-stack, real-time, multi-hospital ICD platform for hackathon demo.

## Features
- Role-based login (Hospital, Doctor, Patient)
- Dynamic dashboards and lists
- NLP-powered patient discharge analysis
- ICD disease library with search/filter
- Doctor-patient messaging (text/voice)
- Multilingual & accessibility support
- Live hospital monitoring
- JSON file database (for demo)

## Folder Structure

MedSecure-ICD-Platform/
├── backend
│   ├── server.js
│   ├── routes/
│   ├── services/
│   └── database/
└── frontend
    ├── pages/
    ├── components/
    └── App.jsx

## Backend Setup

```
cd backend
npm install express cors express-session bcrypt
node server.js
```

- Runs on http://localhost:5000
- JSON DB in backend/database/

## Frontend Setup

```
cd frontend
npm install
npm start
```

- Runs on http://localhost:3000

## Sample Logins

- Hospital: citygen / password123
- Doctor: asha / password123
- Patient: pat1 (ask doctor for password)

## Notes
- All data is dynamic from JSON files
- NLP engine auto-detects diseases and deceased status
- Messaging is real-time (polling for demo)
- Multilingual and accessibility features included

---

**For hackathon demo only.**
