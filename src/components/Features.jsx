import React from 'react';

export default function Features() {
  return (
    <section className="features-section" id="features">
      <div className="sec-label">Everything you need</div>
      <h2 className="sec-title fi-anim">Powerful tools, zero hassle</h2>
      <p className="sec-sub fi-anim" style={{ margin: '0 auto 2.5rem' }}>
        All modules from Problem 306 built and ready.
      </p>
      <div className="feat-grid">
        <div className="fc fi-anim">
          <div className="fi fi-p">
            <i className="fa-solid fa-list-ul"></i>
          </div>
          <h3>Multiple Wishlists</h3>
          <p>Create unlimited lists by occasion, category, or person. Birthday, travel, home — all organised.</p>
        </div>
        <div className="fc fi-anim" style={{ transitionDelay: '.06s' }}>
          <div className="fi fi-k">
            <i className="fa-solid fa-tag"></i>
          </div>
          <h3>Price Drop Alerts</h3>
          <p>Set a target price per item. Get notified the moment it drops below your threshold.</p>
        </div>
        <div className="fc fi-anim" style={{ transitionDelay: '.12s' }}>
          <div className="fi fi-a">
            <i className="fa-solid fa-box-open"></i>
          </div>
          <h3>Stock Alerts</h3>
          <p>Track inventory levels. We ping you before a limited product sells out.</p>
        </div>
        <div className="fc fi-anim" style={{ transitionDelay: '.18s' }}>
          <div className="fi fi-t">
            <i className="fa-solid fa-share-nodes"></i>
          </div>
          <h3>Share Link</h3>
          <p>One-click shareable link for any wishlist. Perfect for gift guides or group shopping.</p>
        </div>
        <div className="fc fi-anim" style={{ transitionDelay: '.24s' }}>
          <div className="fi fi-b">
            <i className="fa-solid fa-cart-arrow-down"></i>
          </div>
          <h3>Move to Cart</h3>
          <p>Instantly move saved items to your cart when you're ready to buy.</p>
        </div>
        <div className="fc fi-anim" style={{ transitionDelay: '.30s' }}>
          <div className="fi fi-r">
            <i className="fa-solid fa-user-shield"></i>
          </div>
          <h3>Admin Panel</h3>
          <p>Full dashboard: manage users, items, notifications and site analytics in one place.</p>
        </div>
      </div>
    </section>
  );
}
