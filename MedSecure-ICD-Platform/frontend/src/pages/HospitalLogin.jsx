import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function HospitalLogin({ language }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [stats, setStats] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, role: 'hospital' })
    });
    const data = await res.json();
    if (res.ok) {
      // Fetch hospital stats
      fetch('http://localhost:5000/api/stats')
        .then(r => r.json())
        .then(setStats);
    } else {
      setError(data.message);
    }
  };

  return (
    <div className="login-page">
      <h2>Hospital Login</h2>
      <form onSubmit={handleLogin}>
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">Login</button>
        <button type="button" onClick={() => navigate(-1)}>Back</button>
        {error && <div className="error">{error}</div>}
      </form>
      {stats && (
        <div className="hospital-stats">
          <div>Total Doctors: {stats.totalDoctors}</div>
          <div>Total Patients: {stats.totalPatients}</div>
          <div>Critical Patients: {stats.criticalPatients}</div>
          <div>Recovered Patients: {stats.recoveredPatients}</div>
        </div>
      )}
    </div>
  );
}

export default HospitalLogin;
