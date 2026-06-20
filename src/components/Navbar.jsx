import React from 'react';

export default function Navbar({ showToast, onSwitchTab }) {
  return (
    <nav>
      <a href="#" className="nav-logo">
        <div className="logo-icon">❤️</div> WishList
      </a>
      <ul className="nav-links">
        <li><a href="#demo">My Lists</a></li>
        <li><a href="#alerts">Alerts</a></li>
        <li><a href="#features">Features</a></li>
        <li><a href="#how">How it works</a></li>
      </ul>
      <div className="nav-right">
        <div 
          className="bell-wrap" 
          onClick={() => showToast('🔔 3 new alerts! Check your price drops.', 'info')}
        >
          <i className="fa-regular fa-bell" style={{ fontSize: '18px', color: 'var(--muted)', cursor: 'pointer' }}></i>
          <div className="badge-dot"></div>
        </div>
        <a href="#login" className="nb" onClick={() => onSwitchTab('login')}>Sign in</a>
        <a href="#signup" className="np" onClick={() => onSwitchTab('signup')}>Get started free</a>
      </div>
    </nav>
  );
}
