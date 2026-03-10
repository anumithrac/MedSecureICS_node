import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PatientDashboard({ language }) {
  const [patient, setPatient] = useState(null);
  const [doctor, setDoctor] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // For demo, use a fixed patientId (pat1)
    fetch('http://localhost:5000/api/patients/pat1')
      .then(res => res.json())
      .then(data => {
        if (data.status === 'deceased') {
          setError('Account blocked (deceased)');
        } else {
          setPatient(data);
          fetch(`http://localhost:5000/api/doctors/${data.doctorId}`)
            .then(r => r.json())
            .then(setDoctor);
        }
      });
  }, []);

  if (error) return <div>{error}</div>;
  if (!patient || !doctor) return <div>Loading...</div>;

  return (
    <div className="patient-dashboard">
      <h2>Patient Dashboard</h2>
      <div>Name: {patient.name}</div>
      <div>Doctor: {doctor.name}</div>
      <div>Diagnosis: {patient.dischargeSummary}</div>
      <div>Language: {language}</div>
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}

export default PatientDashboard;
