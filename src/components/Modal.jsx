import React, { useState, useEffect } from 'react';

export default function Modal({ isOpen, onClose, onSave, item }) {
  const [targetPrice, setTargetPrice] = useState('');

  // Pre-fill target price if item changes or exists
  useEffect(() => {
    if (item) {
      setTargetPrice(item.target || '');
    } else {
      setTargetPrice('');
    }
  }, [item, isOpen]);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    if (!targetPrice) {
      onSave(null); // Triggers warning toast in App.jsx
      return;
    }
    onSave(parseInt(targetPrice));
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay open" onClick={handleOverlayClick}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>
          <i className="fa-solid fa-xmark"></i>
        </button>
        <h3>🔔 Set Price Alert</h3>
        <p>We'll notify you when the price drops below your target.</p>
        <form onSubmit={handleSave}>
          <div className="field" style={{ marginBottom: '.8rem' }}>
            <label>Target Price (₹)</label>
            <div className="fw">
              <i className="fa-solid fa-indian-rupee-sign fi"></i>
              <input
                type="number"
                value={targetPrice}
                onChange={(e) => setTargetPrice(e.target.value)}
                placeholder="e.g. 1999"
              />
            </div>
          </div>
          <div className="field" style={{ marginBottom: '1rem' }}>
            <label>Alert via</label>
            <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.8rem', color: 'var(--muted)', cursor: 'pointer' }}>
                <input type="checkbox" defaultChecked style={{ accentColor: 'var(--brand)' }} /> Email
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.8rem', color: 'var(--muted)', cursor: 'pointer' }}>
                <input type="checkbox" style={{ accentColor: 'var(--brand)' }} /> Push
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.8rem', color: 'var(--muted)', cursor: 'pointer' }}>
                <input type="checkbox" style={{ accentColor: 'var(--brand)' }} /> WhatsApp
              </label>
            </div>
          </div>
          <button type="submit" className="auth-submit">
            <i className="fa-solid fa-bell"></i> Activate Alert
          </button>
        </form>
      </div>
    </div>
  );
}
