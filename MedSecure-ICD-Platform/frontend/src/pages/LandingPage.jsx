import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const states = [
  'Maharashtra',
  'Tamil Nadu',
  'Karnataka',
  'Kerala',
  'Telangana',
  'West Bengal',
  'Madhya Pradesh',
  'Gujarat',
  'Punjab',
  'Bihar',
];

function LandingPage({ language }) {
  const [selectedState, setSelectedState] = useState('');
  const [hospitals, setHospitals] = useState([]);
  const [selectedHospital, setSelectedHospital] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/auth/hospitals')
      .then(res => res.json())
      .then(data => setHospitals(data));
  }, []);

  const handleProceed = () => {
    if (selectedHospital) navigate('/hospital-login');
  };

  return (
    <div className="landing-page gradient-bg">
      <h1>MedSecure ICD Platform</h1>
      <h2>Secure, Scalable, Real-time ICD Management</h2>
      <div className="form-group">
        <label>State</label>
        <select value={selectedState} onChange={e => setSelectedState(e.target.value)}>
          <option value="">Select State</option>
          {states.map(state => (
            <option key={state} value={state}>{state}</option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Hospital</label>
        <select value={selectedHospital} onChange={e => setSelectedHospital(e.target.value)}>
          <option value="">Select Hospital</option>
          {hospitals
            .filter(h => !selectedState || h.state === selectedState)
            .map(h => (
              <option key={h.hospitalId} value={h.hospitalId}>{h.name}</option>
            ))}
        </select>
      </div>
      <button onClick={handleProceed} disabled={!selectedHospital}>Proceed</button>
      <div className="accessibility-options">
        <button>Language</button>
        <button>Emergency Help</button>
        <button>👁️ Large Font</button>
      </div>
    </div>
  );
}

export default LandingPage;
