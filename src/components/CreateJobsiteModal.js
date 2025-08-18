
import React, { useState, useRef } from 'react';
import ActionButton from './ActionButton';

function CreateJobsiteModal({ onClose, onCreate }) {
  // Add hoveredCatIdx state for category dropdown hover effect
  const [hoveredCatIdx, setHoveredCatIdx] = useState(null);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState([]);
  const [catOpen, setCatOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const catRef = useRef();
  const statusRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;
    onCreate({ name, status, category });
  };

  // Click outside to close dropdowns
  React.useEffect(() => {
    function handleClick(e) {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false);
      if (statusRef.current && !statusRef.current.contains(e.target)) setStatusOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const categoryOptions = [
    { value: 'Sidewalk Shed', color: '#4caf50' },
    { value: 'Scaffold', color: '#ffe066' },
    { value: 'Shoring', color: '#a259f7' }
  ];
  const statusOptions = [
    { value: 'Completed', color: '#4caf50', bg: '#e6f7e6' },
    { value: 'In Progress', color: '#8fd16a', bg: '#eafbe6' },
    { value: 'On Hold', color: '#ffe066', bg: '#fffbe6' }
  ];

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.15)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: '#fff', borderRadius: 8, width: 868, height: 388, boxShadow: '0 2px 16px #aaa', padding: 0, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
        {/* Title row */}
        <div style={{ background: '#f7f7f9', fontWeight: 'bold', fontSize: 20, color: '#222', padding: '20px 32px 10px 32px', borderTopLeftRadius: 8, borderTopRightRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span>Title</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 24, color: '#888', cursor: 'pointer', lineHeight: 1, padding: 0 }} aria-label="Close">×</button>
        </div>
        {/* Info row */}
        <div style={{ background: '#fff', padding: '10px 32px 0 32px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: '#1976d2',
            color: '#fff',
            fontWeight: 'bold',
            fontSize: 16,
            marginRight: 8,
            flexShrink: 0
          }}>i</span>
          <span style={{ color: '#555', fontSize: 15 }}>
            Informative piece of text that can be used regarding this modal.
          </span>
        </div>
        {/* Go Back Button */}
        {/* Form */}
        <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '10px 32px 0 32px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' }}>
          <div style={{ display: 'flex', gap: 16, marginBottom: 16, marginTop: 16 }}>
            <div style={{ flex: 2 }}>
              <label style={{ display: 'block', marginBottom: 4, fontWeight: 500 }}>Name</label>
              <input value={name} onChange={e => setName(e.target.value)} placeholder="Type the jobsite's name" style={{ width: '100%', padding: 10, borderRadius: 4, border: 'none', fontSize: 15, background: '#fafbfc' }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 16, marginBottom: 24 }}>
            <div style={{ flex: 2, position: 'relative' }} ref={catRef}>
              <label style={{ display: 'block', marginBottom: 4, fontWeight: 500 }}>Category Included</label>
              <div
                style={{
                  width: '100%',
                  minHeight: 40,
                  borderRadius: 4,
                  border: 'none',
                  fontSize: 16,
                  background: '#fafbfc',
                  color: Array.isArray(category) && category.length ? '#222' : '#aaa',
                  outline: 'none',
                  boxSizing: 'border-box',
                  boxShadow: catOpen ? '0 0 0 2px #a259f733' : 'none',
                  transition: 'border 0.2s, box-shadow 0.2s',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  position: 'relative',
                  height: 40,
                }}
                onClick={() => setCatOpen(v => !v)}
                tabIndex={0}
              >
                {(!Array.isArray(category) || category.length === 0) && <span style={{ color: '#aaa' }}>Select</span>}
                {Array.isArray(category) && category.length > 0 && category.length < categoryOptions.length && (
                  <span style={{ color: '#aaa', fontSize: 15, fontWeight: 400 }}>
                    {category.length === 1 ? category[0] : `${category.length} selected`}
                  </span>
                )}
                {Array.isArray(category) && category.length === categoryOptions.length && (
                  <span style={{ color: '#aaa', fontSize: 15, fontWeight: 400 }}>All of them selected</span>
                )}
                <span style={{ marginLeft: 'auto', marginRight: 0, color: '#888', fontSize: 18, pointerEvents: 'none' }}>▼</span>
                {catOpen && (
                  <div style={{ position: 'absolute', left: 0, top: 40, width: '100%', background: '#fff', border: '1.5px solid #a259f7', borderRadius: 4, zIndex: 10, boxShadow: '0 2px 8px #eee', padding: 0 }}>
                    {categoryOptions.map((opt, idx) => {
                      const isSelected = Array.isArray(category) && category.includes(opt.value);
                      let bg = '#fff';
                      let color = '#222';
                      let checkColor = '#fff';
                      if (isSelected) {
                        if (opt.value === 'Sidewalk Shed') { bg = '#4caf50'; checkColor = '#fff'; color = '#fff'; }
                        if (opt.value === 'Scaffold') { bg = '#ffe066'; checkColor = '#fff'; color = '#fff'; }
                        if (opt.value === 'Shoring') { bg = '#a259f7'; checkColor = '#fff'; color = '#fff'; }
                      }
                      let hoverBg = '#fff';
                      if (opt.value === 'Sidewalk Shed') hoverBg = '#4caf50';
                      if (opt.value === 'Scaffold') hoverBg = '#ffe066';
                      if (opt.value === 'Shoring') hoverBg = '#a259f7';
                      return (
                        <div
                          key={opt.value}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0 16px',
                            height: 40,
                            cursor: 'pointer',
                            background: hoveredCatIdx === idx ? hoverBg : bg,
                            color: hoveredCatIdx === idx ? '#fff' : color,
                            fontWeight: isSelected ? 600 : 400,
                            borderBottom: '1px solid #f0f0f0',
                            position: 'relative',
                            transition: 'background 0.2s, color 0.2s',
                          }}
                          onClick={e => {
                            e.stopPropagation();
                            if (!isSelected) setCategory([...category, opt.value]);
                            else setCategory(category.filter(c => c !== opt.value));
                          }}
                          onMouseEnter={() => setHoveredCatIdx(idx)}
                          onMouseLeave={() => setHoveredCatIdx(null)}
                        >
                          {opt.value}
                          {isSelected && (
                            <span style={{ marginLeft: 'auto', fontSize: 22, fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center' }}>✔</span>
                          )}
                        </div>
                      );
                    })}

                  </div>
                )}
              </div>
              {Array.isArray(category) && category.length > 0 && (
                <div style={{ marginTop: 8, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {category.map(cat => {
                    const opt = categoryOptions.find(o => o.value === cat);
                    return (
                      <span key={cat} style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        background: '#fff',
                        borderRadius: 14,
                        padding: '2px 8px 2px 6px',
                        fontSize: 14,
                        fontWeight: 400,
                        color: '#444',
                        marginRight: 0,
                        marginBottom: 2,
                        border: 'none',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.04)',
                        gap: 6
                      }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: opt?.color, display: 'inline-block', marginRight: 6 }} />
                        {cat}
                        <span
                          style={{ marginLeft: 8, color: '#fff', background: '#ff5c5c', borderRadius: 7, width: 18, height: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, cursor: 'pointer', boxShadow: '0 1px 2px rgba(0,0,0,0.10)' }}
                          onClick={e => { e.stopPropagation(); setCategory(category.filter(c => c !== cat)); }}
                        >
                          <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M4 4L12 12" stroke="#fff" strokeWidth="2" strokeLinecap="round"/><path d="M12 4L4 12" stroke="#fff" strokeWidth="2" strokeLinecap="round"/></svg>
                        </span>
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
            {/* Status custom dropdown */}
            <div style={{ flex: 1, position: 'relative' }} ref={statusRef}>
              <label style={{ display: 'block', marginBottom: 4, fontWeight: 500 }}>Status</label>
              <div
                style={{
                  width: '100%',
                  minHeight: 40,
                  borderRadius: 4,
                  border: 'none',
                  fontSize: 16,
                  background: '#fafbfc',
                  color: status ? '#222' : '#aaa',
                  outline: 'none',
                  boxSizing: 'border-box',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  position: 'relative',
                  height: 40,
                }}
                onClick={() => setStatusOpen(v => !v)}
                tabIndex={0}
              >
                {status ? (
                  <>
                    <span style={{ width: 10, height: 10, borderRadius: '50%', background: statusOptions.find(o => o.value === status)?.color, display: 'inline-block', marginRight: 8 }} />
                    {status}
                  </>
                ) : <span style={{ color: '#aaa' }}>Select one</span>}
                <span style={{ marginLeft: 'auto', marginRight: 0, color: '#888', fontSize: 18, pointerEvents: 'none' }}>▼</span>
                {statusOpen && (
                  <div style={{ position: 'absolute', left: 0, top: 40, width: '100%', background: '#fff', border: '1.5px solid #a259f7', borderRadius: 4, zIndex: 10, boxShadow: '0 2px 8px #eee', padding: 0 }}>
                    {statusOptions.map(opt => (
                      <div
                        key={opt.value}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          padding: '0 16px',
                          height: 40,
                          cursor: 'pointer',
                          background: status === opt.value ? opt.bg : '#fff',
                          color: status === opt.value ? '#222' : '#222',
                          fontWeight: status === opt.value ? 600 : 400,
                          borderBottom: '1px solid #f0f0f0',
                          position: 'relative',
                          transition: 'background 0.2s, color 0.2s',
                        }}
                        onClick={e => { e.stopPropagation(); setStatus(opt.value); setStatusOpen(false); }}
                        onMouseEnter={e => e.currentTarget.style.background = opt.bg}
                        onMouseLeave={e => e.currentTarget.style.background = status === opt.value ? opt.bg : '#fff'}
                      >
                        {opt.value}
                        {status === opt.value && <span style={{ marginLeft: 'auto', fontSize: 22, fontWeight: 700, color: '#222', display: 'flex', alignItems: 'center' }}>✔</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
                
            </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, marginBottom: 24, marginTop: 8 }}>
            <ActionButton variant="cancel" onClick={onClose} style={{ fontSize: 13, minWidth: 90, padding: '5px 12px 5px 10px' }}>Cancel Changes</ActionButton>
            <ActionButton variant="save" type="submit" style={{ fontSize: 13, minWidth: 90, padding: '5px 12px 5px 10px' }}>Save Changes</ActionButton>
          </div>
  </form>
      </div>
    </div>
  );
}

export default CreateJobsiteModal;
