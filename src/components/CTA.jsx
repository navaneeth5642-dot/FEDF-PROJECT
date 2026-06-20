import React from 'react';

export default function CTA({ onSwitchTab }) {
  const handleSignUpClick = (e) => {
    e.preventDefault();
    onSwitchTab('signup');
    const element = document.getElementById('signup');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="cta-section">
      <div className="cta-box fi-anim">
        <h2>Ready to shop smarter?</h2>
        <p>Join 12,000+ shoppers saving money every day with WishList.</p>
        <a href="#signup" className="hbp" onClick={handleSignUpClick} style={{ display: 'inline-flex' }}>
          <i className="fa-solid fa-heart"></i> Create free account
        </a>
      </div>
    </section>
  );
}
