import React from 'react';

const MODULES = [
  { icon: 'fa-list-check', name: 'Wishlist Create' },
  { icon: 'fa-plus', name: 'Item Add' },
  { icon: 'fa-layer-group', name: 'Multiple Lists' },
  { icon: 'fa-link', name: 'Share Link' },
  { icon: 'fa-tag', name: 'Price Alert' },
  { icon: 'fa-box', name: 'Stock Alert' },
  { icon: 'fa-cart-arrow-down', name: 'Cart Move' },
  { icon: 'fa-clock-rotate-left', name: 'History' },
  { icon: 'fa-bell', name: 'Notifications' },
  { icon: 'fa-user-shield', name: 'Admin Panel' },
];

export default function Modules() {
  return (
    <section className="modules-section" id="modules">
      <div className="sec-label">Problem 306</div>
      <h2 className="sec-title fi-anim">All 10+ modules implemented</h2>
      <div className="mod-grid">
        {MODULES.map((mod, idx) => (
          <div key={idx} className="mod-pill">
            <i className={`fa-solid ${mod.icon}`}></i> {mod.name}
          </div>
        ))}
      </div>
    </section>
  );
}
