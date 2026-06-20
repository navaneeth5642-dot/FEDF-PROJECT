import React from 'react';

const PRICE_ALERTS = [
  { icon: '🎧', name: 'Sony WH-1000XM5', meta: 'Dropped ₹8,000 · Now ₹24,990', type: 'green' },
  { icon: '📱', name: 'iPhone 15 Pro', meta: '₹2,000 below target · Act fast!', type: 'green' },
  { icon: '📚', name: 'Atomic Habits', meta: 'Was ₹399 → Now ₹299', type: 'green' },
  { icon: '👟', name: 'Nike Air Max 270', meta: 'Still ₹1,495 above target', type: 'amber' },
  { icon: '🌀', name: 'Dyson V12', meta: 'Price dropped 23% this week', type: 'green' },
];

const STOCK_ALERTS = [
  { icon: '📺', name: 'Samsung 65" QLED', meta: 'Only 2 left in stock!', type: 'red' },
  { icon: '🍳', name: 'Philips Air Fryer', meta: 'Out of stock — get notified', type: 'red' },
  { icon: '🎵', name: 'AirPods Pro 2', meta: 'Only 3 remaining', type: 'red' },
  { icon: '💻', name: 'MacBook Air M3', meta: 'Back in stock · 18 available', type: 'green' },
];

export default function AlertsPanel({ showToast }) {
  return (
    <section className="alerts-section" id="alerts">
      <div className="sec-label">Smart Alerts</div>
      <h2 className="sec-title fi-anim">Price Drop &amp; Stock Alerts</h2>
      <p className="sec-sub fi-anim">Real-time monitoring on all your saved items. Never miss a deal again.</p>
      <div className="alerts-layout">
        <div className="alert-panel fi-anim">
          <div className="alert-panel-hdr">
            <h3>
              <i className="fa-solid fa-tag" style={{ color: 'var(--green)' }}></i> Price Drop Alerts
            </h3>
            <span className="alert-count">5 active</span>
          </div>
          <div className="alert-list" id="priceAlertList">
            {PRICE_ALERTS.map((a, idx) => (
              <div key={idx} className="al-item">
                <div className={`al-icon al-${a.type}`}>{a.icon}</div>
                <div className="al-info">
                  <div className="al-name">{a.name}</div>
                  <div className="al-meta">{a.meta}</div>
                </div>
                <button
                  type="button"
                  className="al-action"
                  onClick={() => showToast(`🛒 Opening ${a.name}`, 'info')}
                >
                  Buy now
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="alert-panel fi-anim" style={{ transitionDelay: '.1s' }}>
          <div className="alert-panel-hdr">
            <h3>
              <i className="fa-solid fa-box" style={{ color: 'var(--red)' }}></i> Stock Alerts
            </h3>
            <span className="alert-count">4 active</span>
          </div>
          <div className="alert-list" id="stockAlertList">
            {STOCK_ALERTS.map((a, idx) => (
              <div key={idx} className="al-item">
                <div className={`al-icon al-${a.type}`}>{a.icon}</div>
                <div className="al-info">
                  <div className="al-name">{a.name}</div>
                  <div className="al-meta">{a.meta}</div>
                </div>
                <button
                  type="button"
                  className="al-action"
                  onClick={() =>
                    showToast(
                      a.type === 'red' ? `🔔 Alert set for ${a.name}` : `🔍 Viewing ${a.name}`,
                      a.type === 'red' ? 'success' : 'info'
                    )
                  }
                >
                  {a.type === 'red' ? 'Alert me' : 'View'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
