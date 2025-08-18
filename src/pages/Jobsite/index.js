import React, { useState } from 'react';
import searchIcone from '../../assets/searchIcone.png';
import AddressModal from '../../components/AddressModal';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addOrUpdateItem, setItems } from '../../store/jobsiteSlice';

const services = [
  'Sidewalk Shed',
  'Scaffold',
];

const initialData = [
  { nr: 1, item: 'G42295', quantity: 10, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { nr: 2, item: 'M721', quantity: 83, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { nr: 3, item: 'M94796', quantity: 31, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { nr: 4, item: 'S25907', quantity: 47, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { nr: 5, item: 'A68446', quantity: 52, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { nr: 6, item: 'F3786', quantity: 10, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { nr: 7, item: 'R69895', quantity: 30, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { nr: 8, item: 'A29259', quantity: 32, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { nr: 9, item: 'A41878', quantity: 16, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { nr: 10, item: 'A37244', quantity: 13, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { nr: 11, item: 'M89319', quantity: 10, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.', notes: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
];

export default function Jobsite() {

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const jobsite = location.state?.jobsite || { name: '262 3rd Avenue, New York' };
  const [selectedService, setSelectedService] = useState(services[0]);
  const [search, setSearch] = useState('');

  // Address modal state
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [modalRow, setModalRow] = useState(null);

  // Redux state
  const items = useSelector(state => state.jobsite.items);
  // On mount, initialize redux state if empty
  React.useEffect(() => {
    if (!items || items.length === 0) {
      dispatch(setItems(initialData));
    }
  }, [dispatch, items]);

  // Filter data by search
  const data = (items || []).filter(row =>
    Object.values(row).some(val => String(val).toLowerCase().includes(search.toLowerCase()))
  );

  // Save handler for modal
  const handleSaveModal = (row) => {
    dispatch(addOrUpdateItem(row));
  };

  // State for selected row number (for deletion)
  const [selectedRowNr, setSelectedRowNr] = useState(null);

  // Remove handler for X icon
  const handleRemoveRow = () => {
    if (selectedRowNr != null) {
      const filtered = items.filter(row => row.nr !== selectedRowNr);
      dispatch(setItems(filtered));
      setSelectedRowNr(null);
    }
  };

  return (
    <div style={{ background: '#f5f6f8', minHeight: '100vh', padding: 0 }}>
      <AddressModal
        open={addressModalOpen}
        onClose={() => setAddressModalOpen(false)}
        initialData={modalRow}
        onSave={handleSaveModal}
      />
  <div style={{ display: 'flex', gap: 16, padding: 16 }}>
        {/* Left panel */}
        <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.10)', width: 340, minHeight: 500, padding: 0, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
          {/* Jobsite name with background */}
          <div style={{ background: '#f7f7f9', fontWeight: 600, fontSize: 17, marginBottom: 0, padding: '14px 18px', borderTopLeftRadius: 10, borderTopRightRadius: 10 }}>{jobsite.name}</div>
          <div style={{ flex: 1, padding: '16px 18px 0 18px' }}>
            {/* Sidewalk Shed selected: green, Scaffold: plain */}
            <div
              key="Sidewalk Shed"
              onClick={() => setSelectedService('Sidewalk Shed')}
              style={{
                background: selectedService === 'Sidewalk Shed' ? '#4caf50' : '#f7f7f9',
                color: selectedService === 'Sidewalk Shed' ? '#fff' : '#222',
                borderRadius: 4,
                padding: '10px 0',
                marginBottom: 10,
                textAlign: 'center',
                fontWeight: 500,
                fontSize: 16,
                cursor: 'pointer',
                position: 'relative',
                border: selectedService === 'Sidewalk Shed' ? '2px solid #4caf50' : 'none',
                transition: 'background 0.2s, color 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Sidewalk Shed
              {selectedService === 'Sidewalk Shed' && (
                <span style={{ position: 'absolute', right: 16, color: '#fff', fontSize: 28, fontWeight: 700, display: 'flex', alignItems: 'center' }}>✔</span>
              )}
            </div>
            <div
              key="Scaffold"
              onClick={() => setSelectedService('Scaffold')}
              style={{
                background: selectedService === 'Scaffold' ? '#ffe066' : '#f7f7f9',
                color: '#222',
                borderRadius: 4,
                padding: '10px 0',
                marginBottom: 10,
                textAlign: 'center',
                fontWeight: 500,
                fontSize: 16,
                cursor: 'pointer',
                position: 'relative',
                border: selectedService === 'Scaffold' ? '2px solid #ffe066' : 'none',
                transition: 'background 0.2s, color 0.2s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              Scaffold
              {selectedService === 'Scaffold' && (
                <span style={{ position: 'absolute', right: 16, color: '#222', fontSize: 28, fontWeight: 700, display: 'flex', alignItems: 'center' }}>✔</span>
              )}
            </div>
          </div>
          <button onClick={() => navigate(-1)} style={{ margin: '16px 0 16px 18px', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 4, padding: '8px 24px', fontWeight: 500, fontSize: 15, display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', alignSelf: 'flex-start' }}>
            Go Back <span style={{ fontSize: 18, marginLeft: 4 }}>←</span>
          </button>
        </div>
        {/* Right panel */}
  <div style={{ background: '#fff', borderRadius: 10, boxShadow: '0 1px 4px rgba(0,0,0,0.10)', flex: 1, minHeight: 500, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
          {/* Data Grid header */}
          <div style={{ display: 'flex', alignItems: 'center', padding: '0', borderTopLeftRadius: 10, borderTopRightRadius: 10, background: '#fff', borderBottom: 'none', border: '2px solid #a259f7', boxSizing: 'border-box', marginBottom: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 17, flex: 1, padding: '14px 0 14px 24px', display: 'flex', alignItems: 'center' }}>
              {selectedService}
            </div>
            <div style={{ width: 420, marginRight: 8, marginTop: 8, marginBottom: 8, display: 'flex', alignItems: 'center' }}>
              <input
                type="text"
                placeholder="Search a driver"
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{
                  padding: '10px 16px 10px 40px',
                  width: '100%',
                  borderRadius: 8,
                  border: '1.5px solid #e0e0e0',
                  fontSize: 16,
                  background: `#f7f7f9 url(${searchIcone}) 14px center no-repeat`,
                  backgroundSize: '18px 18px',
                  outline: 'none',
                  color: '#333',
                  boxSizing: 'border-box',
                  boxShadow: 'none',
                  transition: 'border 0.2s',
                }}
              />
            </div>
            {/* X icon for clearing all data, only if Sidewalk Shed is selected and data is present */}
            {selectedService === 'Sidewalk Shed' && data.length > 0 && (
              <button
                onClick={() => {
                  dispatch(setItems([]));
                  setSelectedRowNr(null);
                  setSelectedService(null);
                }}
                style={{
                  marginLeft: 12,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  height: 32,
                }}
                aria-label="Remove all data"
              >
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M8 8L24 24" stroke="#222" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M24 8L8 24" stroke="#222" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </button>
            )}
          </div>
          {/* Data Grid content */}
          <div style={{ flex: 1, overflow: 'auto', padding: 0 }}>
            {(!selectedService || data.length === 0) ? (
              <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <img src={require('../../assets/packages.png')} alt="No Service" style={{ width: 180, marginBottom: 24 }} />
                <div style={{ fontWeight: 600, fontSize: 20, color: '#222', marginBottom: 8 }}>No Service Selected</div>
                <div style={{ color: '#444', fontSize: 16, textAlign: 'center' }}>Please select a service on your left to proceed.</div>
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 17, margin: 0 }}>
                <thead>
                  <tr style={{ background: '#f7f7f9', fontWeight: 600 }}>
                    <th style={{ textAlign: 'left', padding: '12px 16px', fontWeight: 600 }}>Nr.</th>
                    <th style={{ textAlign: 'left', padding: '12px 16px', fontWeight: 600 }}>Item</th>
                    <th style={{ textAlign: 'left', padding: '12px 16px', fontWeight: 600 }}>Quantity</th>
                    <th style={{ textAlign: 'left', padding: '12px 16px', fontWeight: 600 }}>Description</th>
                    <th style={{ textAlign: 'left', padding: '12px 16px', fontWeight: 600 }}>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {data.map(row => (
                    <tr
                      key={row.nr}
                      style={{ background: row.nr % 2 === 0 ? '#fafbfc' : '#fff', cursor: 'pointer', border: selectedRowNr === row.nr ? '2px solid #a259f7' : 'none' }}
                      onClick={() => setSelectedRowNr(row.nr)}
                      onDoubleClick={() => { setModalRow(row); setAddressModalOpen(true); }}
                    >
                      <td style={{ padding: '10px 16px' }}>{row.nr}</td>
                      <td style={{ padding: '10px 16px' }}>{row.item}</td>
                      <td style={{ padding: '10px 16px' }}>{row.quantity}</td>
                      <td style={{ padding: '10px 16px' }}>{row.description}</td>
                      <td style={{ padding: '10px 16px' }}>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
