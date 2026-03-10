import React from 'react';

const Sidebar = ({ setHighContrast, setLargeFont }) => (
  <aside className="sidebar">
    {/* Navigation links, high contrast, large font toggles */}
    <button onClick={() => setHighContrast(v => !v)}>High Contrast</button>
    <button onClick={() => setLargeFont(v => !v)}>Large Font</button>
    {/* ...other sidebar items... */}
  </aside>
);

export default Sidebar;
