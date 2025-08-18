import React from 'react';


function InfoBox() {
  return (
    <div style={{ background: '#f5f5f5', borderRadius: 8, padding: 16, margin: '0 10px 8px 10px', display: 'flex', alignItems: 'center', boxShadow: '0 1px 4px rgba(0,0,0,0.10)' }}>
      <span style={{ color: '#1976d2', fontSize: 24, marginRight: 12 }}>ℹ️</span>
      <div>
        <div style={{ fontWeight: 'bold', fontSize: 18 }}>Title</div>
        <div style={{ color: '#555' }}>Informative piece of text that can be used regarding this modal.</div>
      </div>
    </div>
  );
}

export default InfoBox;
