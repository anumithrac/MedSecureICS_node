import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function PatientDetailAI({ language }) {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [ai, setAI] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/patients/${id}`)
      .then(res => res.json())
      .then(data => {
        setPatient(data);
        // Call NLP engine (simulate for demo)
        fetch('http://localhost:5000/api/icd')
          .then(r => r.json())
          .then(icdList => {
            // Simple keyword match
            const summary = data.dischargeSummary.toLowerCase();
            let detected = [];
            let deceased = false;
            ['expired', 'dead', 'deceased'].forEach(kw => { if (summary.includes(kw)) deceased = true; });
            icdList.forEach(d => {
              d.keywords.forEach(kw => {
                if (summary.includes(kw.toLowerCase())) detected.push({ name: d.name, code: d.code });
              });
            });
            setAI({ detected, deceased });
          });
      });
  }, [id]);

  useEffect(() => {
    if (ai?.deceased) {
      // Play voice alert (simulate)
      alert('Patient marked as deceased!');
    }
  }, [ai]);

  if (!patient) return <div>Loading...</div>;

  return (
    <div className="patient-detail-ai">
      <h2>Patient Details (AI Analysis)</h2>
      <div>Name: {patient.name}</div>
      <div>Status: {patient.status}</div>
      <div>Discharge Summary: {patient.dischargeSummary}</div>
      {ai && (
        <div>
          <h4>AI Detected Diseases:</h4>
          <ul>
            {ai.detected.map((d, i) => (
              <li key={i}>{d.name} (ICD: {d.code})</li>
            ))}
          </ul>
          {ai.deceased && <div className="deceased-alert">Deceased detected! Login blocked.</div>}
        </div>
      )}
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

export default PatientDetailAI;
