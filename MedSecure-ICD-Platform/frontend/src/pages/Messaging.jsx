import React, { useEffect, useState } from 'react';

function Messaging({ language }) {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const doctorId = 'doc1'; // For demo
  const patientId = 'pat1';

  useEffect(() => {
    fetch(`http://localhost:5000/api/messages?doctorId=${doctorId}&patientId=${patientId}`)
      .then(r => r.json())
      .then(setMessages);
  }, []);

  const sendMessage = async () => {
    if (!text) return;
    await fetch('http://localhost:5000/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ doctorId, patientId, sender: 'doctor', text })
    });
    setText('');
    fetch(`http://localhost:5000/api/messages?doctorId=${doctorId}&patientId=${patientId}`)
      .then(r => r.json())
      .then(setMessages);
  };

  return (
    <div className="messaging-module">
      <h2>Doctor-Patient Messaging</h2>
      <div className="chat-list">
        {messages.map(m => (
          <div key={m.id} className={m.sender === 'doctor' ? 'msg-doctor' : 'msg-patient'}>
            <b>{m.sender}:</b> {m.text}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Type message..." />
        <button onClick={sendMessage}>Send</button>
      </div>
      <button onClick={() => window.history.back()}>Back</button>
    </div>
  );
}

export default Messaging;
