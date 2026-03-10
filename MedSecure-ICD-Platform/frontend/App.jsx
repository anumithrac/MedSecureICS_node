import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import HospitalLogin from './pages/HospitalLogin';
import DoctorLogin from './pages/DoctorLogin';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import PatientDetailAI from './pages/PatientDetailAI';
import ICDLibrary from './pages/ICDLibrary';
import Messaging from './pages/Messaging';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import LanguageSelector from './components/LanguageSelector';
import VoiceReader from './components/VoiceReader';
import './index.css';

function App() {
  const [language, setLanguage] = useState('en');
  const [highContrast, setHighContrast] = useState(false);
  const [largeFont, setLargeFont] = useState(false);

  return (
    <Router>
      <div className={`app-container${highContrast ? ' high-contrast' : ''}${largeFont ? ' large-font' : ''}`}>
        <Navbar />
        <LanguageSelector language={language} setLanguage={setLanguage} />
        <VoiceReader />
        <Routes>
          <Route path="/" element={<LandingPage language={language} />} />
          <Route path="/hospital-login" element={<HospitalLogin language={language} />} />
          <Route path="/doctor-login" element={<DoctorLogin language={language} />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard language={language} />} />
          <Route path="/patient-dashboard" element={<PatientDashboard language={language} />} />
          <Route path="/patient/:id" element={<PatientDetailAI language={language} />} />
          <Route path="/icd-library" element={<ICDLibrary language={language} />} />
          <Route path="/messaging" element={<Messaging language={language} />} />
        </Routes>
        <Sidebar setHighContrast={setHighContrast} setLargeFont={setLargeFont} />
      </div>
    </Router>
  );
}

export default App;
