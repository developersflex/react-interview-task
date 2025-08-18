import React from 'react';


function Navbar({ jobsites }) {
  const onRoad = jobsites.filter(j => j.status === 'On Road' || j.status === 'In Progress').length;
  const completed = jobsites.filter(j => j.status === 'Completed').length;
  const onHold = jobsites.filter(j => j.status === 'On Hold').length;

  return (
    <div style={{
      display: 'flex',
      gap: 16,
      margin: '0 10px 24px 10px',
      paddingTop: 8,
      border: '4px solid #e6e6e6',
      borderRadius: 16,
      background: '#fff',
      boxShadow: '0 1px 8px rgba(0,0,0,0.10)',
      paddingBottom: 8,
    }}>
      <div style={{ flex: 1, background: '#ecde7c', color: '#fff', padding: '32px 0', borderRadius: 10, fontWeight: 'bold', fontSize: 32, textAlign: 'center', margin: 8 }}>{onRoad} On Road</div>
      <div style={{ flex: 1, background: '#7ac14d', color: '#fff', padding: '32px 0', borderRadius: 10, fontWeight: 'bold', fontSize: 32, textAlign: 'center', margin: 8 }}>{completed} Completed</div>
      <div style={{ flex: 1, background: '#fe4c4a', color: '#fff', padding: '32px 0', borderRadius: 10, fontWeight: 'bold', fontSize: 32, textAlign: 'center', margin: 8 }}>{onHold} On Hold</div>
    </div>
  );
}

export default Navbar;
