import React, { useState, useEffect, useRef } from 'react';
import ActionButton from './ActionButton';

export default function AddressModal({ open, onClose, initialData, onSave }) {
  const [item, setItem] = useState('');
  const [quantity, setQuantity] = useState('');
  const [description, setDescription] = useState('');
  const [notes, setNotes] = useState('');

  // Dropdown logic
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const itemOptions = [
    'G42295',
    'M721',
    'M94796',
    'S25907',
    'A68446',
    'F3786',
    'R69895',
    'A29259',
    'A41878',
    'A37244',
    'M89319',
  ];
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (open && initialData) {
  setItem(initialData.item || '');
  setQuantity(initialData.quantity || '');
  setDescription(initialData.description || '');
  setNotes(initialData.notes || '');
    }
    if (open && !initialData) {
  setItem(''); setQuantity(''); setDescription(''); setNotes('');
    }
    setDropdownOpen(false);
  }, [open, initialData]);

  
  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    if (dropdownOpen) {
      document.addEventListener('mousedown', handleClick);
      return () => document.removeEventListener('mousedown', handleClick);
    }
  }, [dropdownOpen]);

  if (!open) return null;
  const handleSave = () => {
    if (onSave) {
      onSave({ item, quantity, description, notes });
    }
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: 'rgba(0,0,0,0.25)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backdropFilter: 'blur(2px)'
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 14,
        boxShadow: '0 2px 16px rgba(0,0,0,0.18)',
        minWidth: 820,
        maxWidth: 900,
        width: '98vw',
        padding: 0,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        border: '1.5px solid #e6e6ef',
      }}>
        {/* Close (X) icon */}
        <button onClick={onClose} style={{
          position: 'absolute',
          top: 18,
          right: 18,
          background: 'none',
          border: 'none',
          fontSize: 32,
          color: '#222',
          cursor: 'pointer',
          zIndex: 2,
          fontWeight: 400,
        }} aria-label="Close">&times;</button>
        {/* Title */}
  <div style={{ fontWeight: 700, fontSize: 22, color: '#222', background: '#f7f7f9', padding: '20px 0 20px 24px', borderTopLeftRadius: 14, borderTopRightRadius: 14, letterSpacing: 0.1 }}>Title</div>
  {/* Info */}
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 0 0 24px' }}>
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="14" fill="#1976d2" fillOpacity="0.08"/><path d="M14 8.5V16.5" stroke="#1976d2" strokeWidth="2" strokeLinecap="round"/><circle cx="14" cy="19.5" r="1.5" fill="#1976d2"/></svg>
          <span style={{ color: '#222', fontSize: 15, fontWeight: 400 }}>Informative piece of text that can be used regarding this modal.</span>
        </div>
        {/* Item & Quantity */}
        <div style={{ display: 'flex', gap: 16, padding: '24px 24px 0 24px' }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 6, color: '#222' }}>Item</div>
            <div style={{ position: 'relative' }} ref={dropdownRef}>
              <input
                type="text"
                placeholder="Search & Select item"
                value={item}
                onChange={e => { setItem(e.target.value); setDropdownOpen(true); }}
                onFocus={() => setDropdownOpen(true)}
                style={{
                  width: '100%',
                  padding: '12px 36px 12px 12px',
                  borderRadius: 6,
                  border: 'none',
                  background: '#f7f7f9',
                  fontSize: 15,
                  color: item ? '#222' : '#E0E0E1',
                  outline: 'none',
                  boxSizing: 'border-box',
                  fontWeight: 400,
                  '::placeholder': { color: '#E0E0E1' },
                }}
                autoComplete="off"
              />
              <svg width="18" height="18" viewBox="0 0 22 22" fill="none" style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#bdbdbd', pointerEvents: 'none' }}>
                <path d="M7 9L11 13L15 9" stroke="#bdbdbd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {dropdownOpen && (
                <div style={{
                  position: 'absolute',
                  top: 44,
                  left: 0,
                  width: '100%',
                  background: '#fff',
                  border: '1px solid #e0e0e0',
                  borderRadius: 6,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                  zIndex: 10,
                  maxHeight: 180,
                  overflowY: 'auto',
                }}>
                  {itemOptions.filter(opt => opt.toLowerCase().includes(item.toLowerCase())).map(opt => (
                    <div
                      key={opt}
                      onClick={() => { setItem(opt); setDropdownOpen(false); }}
                      style={{
                        padding: '10px 16px',
                        cursor: 'pointer',
                        background: item === opt ? '#f7f7f9' : '#fff',
                        color: '#222',
                        fontSize: 15,
                        fontWeight: 400,
                      }}
                    >
                      {opt}
                    </div>
                  ))}
                  {itemOptions.filter(opt => opt.toLowerCase().includes(item.toLowerCase())).length === 0 && (
                    <div style={{ padding: '10px 16px', color: '#aaa', fontSize: 15 }}>No results</div>
                  )}
                </div>
              )}
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 6, color: '#222' }}>Quantity</div>
            <input
              type="text"
              placeholder="Set Quantity"
              value={quantity}
              onChange={e => setQuantity(e.target.value)}
              style={{
                width: '100%',
                padding: '12px',
                borderRadius: 6,
                border: 'none',
                background: '#f7f7f9',
                fontSize: 15,
                color: quantity ? '#222' : '#E0E0E1',
                outline: 'none',
                boxSizing: 'border-box',
                fontWeight: 400,
                '::placeholder': { color: '#E0E0E1' },
              }}
              autoComplete="off"
            />
          </div>
        </div>
        {/* Description */}
        <div style={{ padding: '24px 24px 0 24px' }}>
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 6, color: '#222' }}>Description</div>
          <textarea
            placeholder="Type the description..."
            value={description}
            onChange={e => setDescription(e.target.value)}
            style={{
              width: '100%',
              minHeight: 80,
              borderRadius: 6,
              border: 'none',
              background: '#f7f7f9',
              fontSize: 15,
              color: description ? '#222' : '#E0E0E1',
              outline: 'none',
              boxSizing: 'border-box',
              padding: '12px',
              fontWeight: 400,
              resize: 'vertical',
              '::placeholder': { color: '#E0E0E1' },
            }}
            autoComplete="off"
          />
        </div>
        {/* Notes */}
        <div style={{ padding: '24px 24px 0 24px' }}>
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 6, color: '#222' }}>Notes</div>
          <textarea
            placeholder="Type a note..."
            value={notes}
            onChange={e => setNotes(e.target.value)}
            style={{
              width: '100%',
              minHeight: 80,
              borderRadius: 6,
              border: 'none',
              background: '#f7f7f9',
              fontSize: 15,
              color: notes ? '#222' : '#E0E0E1',
              outline: 'none',
              boxSizing: 'border-box',
              padding: '12px',
              fontWeight: 400,
              resize: 'vertical',
              '::placeholder': { color: '#E0E0E1' },
            }}
            autoComplete="off"
          />
        </div>
        {/* Save Changes button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, padding: '24px 24px 24px 24px' }}>
          <ActionButton variant="cancel" onClick={onClose} style={{ fontSize: 13, minWidth: 90, padding: '5px 12px 5px 10px' }}>Cancel Changes</ActionButton>
          <ActionButton variant="save" onClick={handleSave} style={{ fontSize: 13, minWidth: 90, padding: '5px 12px 5px 10px' }}>Save Changes</ActionButton>
        </div>
      </div>
    </div>
  );
}
