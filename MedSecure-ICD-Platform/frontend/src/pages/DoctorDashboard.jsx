import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function DoctorDashboard({ language }) {
  const location = useLocation();
  const navigate = useNavigate();
  const doctor = location.state?.doctor;
  const [stats, setStats] = useState(null);
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    if (doctor) {
      fetch(`http://localhost:5000/api/stats`).then(r => r.json()).then(setStats);
      fetch(`http://localhost:5000/api/doctors/${doctor.doctorId}/patients`).then(r => r.json()).then(setPatients);
    }
  }, [doctor]);

  if (!doctor) return <div>Please login as doctor.</div>;

  return (
    <div className="dashboard-page">
      <aside className="sidebar">{/* ...sidebar... */}</aside>
      <main>
        <div className="doctor-info-card">
          <h3>{doctor.name}</h3>
          <div>Specialization: {doctor.specialization}</div>
          <div>Hospital: {doctor.hospitalId}</div>
        </div>
        <div className="live-stats">
          {stats && (
            <>
              <div>Total Doctors: {stats.totalDoctors}</div>
              <div>Total Patients: {stats.totalPatients}</div>
              <div>Critical Patients: {stats.criticalPatients}</div>
              <div>Recovered Patients: {stats.recoveredPatients}</div>
            </>
          )}
        </div>
        <h4>My Patients</h4>
        <table className="patient-table">
          <thead>
            <tr>
              <th>Patient ID</th>
              <th>Patient Name</th>
              <th>Status</th>
              <th>View Details</th>
            </tr>
          </thead>
          <tbody>
            {patients.map(p => (
              <tr key={p.patientId}>
                <td>{p.patientId}</td>
                <td>{p.name}</td>
                <td>{p.status}</td>
                <td><button onClick={() => navigate(`/patient/${p.patientId}`)}>View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

export default DoctorDashboard;
