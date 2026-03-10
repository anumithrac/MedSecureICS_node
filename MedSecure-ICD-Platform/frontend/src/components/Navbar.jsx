import React from 'react';

const Navbar = () => (
  <nav className="navbar">
    <div className="navbar-title">MedSecure ICD Platform</div>
    <div className="navbar-actions">
      {/* Emergency help, accessibility icons, etc. */}
      <button className="emergency-btn">🚨 Emergency</button>
      <span className="accessibility-icons">🦻 👁️‍🗨️</span>
    </div>
  </nav>
);

export default Navbar;
