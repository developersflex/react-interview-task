import React from 'react';
import searchIcone from '../assets/searchIcone.png';
import { useNavigate } from 'react-router-dom';


const statusColors = {
  'Completed': '#7ac14d',
  'On Hold': '#ffe066',
  'In Progress': '#B3D99B',
  'On Road': '#ffe066',
  'default': '#eee',
};

function JobsiteTable({ jobsites, search, setSearch, onCreate }) {
  const navigate = useNavigate();
  return (
    <div style={{ width: '100%', overflowX: 'auto', borderRadius: 10 }}>
      <div style={{ borderTopLeftRadius: 10, borderTopRightRadius: 10, overflow: 'hidden' }}>
        <div style={{ background: '#f7f7f9', fontWeight: 'bold', fontSize: 18, color: '#222', padding: '16px 24px 8px 24px' }}>Title</div>
        <div style={{ background: '#fff', display: 'flex', alignItems: 'center', gap: 16, marginBottom: 8, padding: '8px 24px 8px 24px' }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 28,
            height: 28,
            borderRadius: '50%',
            background: '#1976d2',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: 18,
            marginRight: 10,
            flexShrink: 0
          }}>i</span>
          <span style={{ color: '#555', fontSize: 16, marginRight: 16 }}>
            Informative piece of text that can be used regarding this modal.
          </span>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
              <input
                type="text"
                placeholder="Search a driver"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  padding: '8px 16px 8px 40px',
                  width: 450,
                  borderRadius: 8,
                  border: '1px solid #e0e0e0',
                  fontSize: 16,
                  background: '#fff',
                  outline: 'none',
                  color: '#333',
                  boxSizing: 'border-box',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
                }}
              />
              <img src={searchIcone} alt="search" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', width: 18, height: 18, pointerEvents: 'none', zIndex: 2, opacity: 0.7 }} />
            </span>
            <button
              type="button"
              onClick={onCreate}
              style={{
                background: '#6dd400',
                color: '#fff',
                border: 'none',
                borderRadius: 10,
                padding: '5px 18px 5px 12px',
                fontWeight: 400,
                fontSize: 15,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
                outline: 'none',
                minWidth: 80,
                justifyContent: 'space-between',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#7ac14d'}
              onMouseLeave={e => e.currentTarget.style.background = '#6dd400'}
              onMouseDown={e => e.currentTarget.style.background = '#5bb300'}
              onMouseUp={e => e.currentTarget.style.background = '#7ac14d'}
            >
              <span style={{ flex: 1, textAlign: 'left', fontWeight: 400, fontSize: 15 }}>Create</span>
              <span style={{ borderLeft: '2px solid rgba(255,255,255,0.18)', height: 22, marginLeft: 10, marginRight: 0, display: 'flex', alignItems: 'center', paddingLeft: 10 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 5V19" stroke="#fff" strokeWidth="3" strokeLinecap="round"/><path d="M5 12H19" stroke="#fff" strokeWidth="3" strokeLinecap="round"/></svg>
              </span>
            </button>
          </div>
        </div>
      </div>
      <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0, fontSize: 15 }}>
        <thead>
          <tr >
            <th style={{ textAlign: 'left', verticalAlign: 'middle', padding: '12px 0 12px 220px', fontWeight: 'bold', width: 520 }}>Jobsite Name</th>
            <th style={{ textAlign: 'center', verticalAlign: 'middle', padding: '12px 110px 12px 0', fontWeight: 'bold', width: 220 }}>Status</th>
          </tr>
        </thead>
        <tbody>
          {jobsites.map((job, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #f0f0f0', background: idx % 2 === 0 ? '#fafbfc' : '#fff' }}>
              <td style={{ padding: '10px 0 10px 220px', textAlign: 'left', verticalAlign: 'middle', width: 520 }}>
                <span
                  style={{ fontWeight: 400, color: '#1976d2', cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}
                  onClick={() => navigate('/jobsite', { state: { jobsite: job } })}
                >
                  {job.name}
                </span>
              </td>
              <td style={{ padding: '10px 110px 10px 0', textAlign: 'center', verticalAlign: 'middle', width: 220 }}>
                <span style={{
                  background: statusColors[job.status] || statusColors['default'],
                  color: '#fff',
                  borderRadius: 6,
                  padding: '6px 22px',
                  fontWeight: 400,
                  fontSize: 16,
                  display: 'inline-block',
                  minWidth: 90,
                  textAlign: 'center',
                  boxShadow: '0 1px 2px rgba(0,0,0,0.10)',
                }}>{job.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default JobsiteTable;
