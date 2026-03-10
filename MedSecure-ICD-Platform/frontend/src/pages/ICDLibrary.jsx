import React, { useEffect, useState } from 'react';

function ICDLibrary({ language }) {
  const [icd, setICD] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/icd').then(r => r.json()).then(setICD);
  }, []);

  const filtered = icd.filter(d =>
    (!search || d.name.toLowerCase().includes(search.toLowerCase())) &&
    (!category || d.category === category)
  );

  const categories = Array.from(new Set(icd.map(d => d.category)));

  return (
    <div className="icd-library">
      <h2>ICD Disease Library</h2>
      <input placeholder="Search disease" value={search} onChange={e => setSearch(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <table>
        <thead>
          <tr>
            <th>ICD Code</th>
            <th>Disease Name</th>
            <th>Description</th>
            <th>🔊</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(d => (
            <tr key={d.code}>
              <td>{d.code}</td>
              <td>{d.name}</td>
              <td>{d.description}</td>
              <td><button aria-label="Read disease aloud">🔊</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <button onClick={() => window.history.back()}>Back</button>
    </div>
  );
}

export default ICDLibrary;
