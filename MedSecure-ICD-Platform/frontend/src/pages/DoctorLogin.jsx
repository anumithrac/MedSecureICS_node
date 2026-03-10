import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function DoctorLogin({ language }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const res = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password, role: 'doctor' })
    });
    const data = await res.json();
    if (res.ok) {
      navigate('/doctor-dashboard', { state: { doctor: data.user } });
    } else {
      setError(data.message);
    }
  };

  return (
    <div className="login-page">
      <h2>Doctor Login</h2>
      <form onSubmit={handleLogin}>
        <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        <button type="submit">Login</button>
        <button type="button" onClick={() => navigate(-1)}>Back</button>
        {error && <div className="error">{error}</div>}
      </form>
      <div className="voice-accessibility">🔊 Voice Reading Enabled</div>
    </div>
  );
}

export default DoctorLogin;
