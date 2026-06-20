import React from 'react';

export default function HowItWorks() {
  return (
    <section className="how-section" id="how">
      <div style={{ textAlign: 'center' }}>
        <div className="sec-label">Simple</div>
        <h2 className="sec-title fi-anim">How it works</h2>
        <p className="sec-sub fi-anim" style={{ margin: '0 auto 0' }}>
          Live in under 2 minutes — no credit card needed.
        </p>
      </div>
      <div className="steps-wrap">
        <div className="step fi-anim">
          <div className="step-n">1</div>
          <h4>Create account</h4>
          <p>Sign up with email, Google or GitHub. Completely free.</p>
        </div>
        <div className="step fi-anim" style={{ transitionDelay: '.08s' }}>
          <div className="step-n">2</div>
          <h4>Add items</h4>
          <p>Paste a link or type the product name. Set a target price.</p>
        </div>
        <div className="step fi-anim" style={{ transitionDelay: '.16s' }}>
          <div className="step-n">3</div>
          <h4>Set alerts</h4>
          <p>Choose price target &amp; stock level. We track it 24/7.</p>
        </div>
        <div className="step fi-anim" style={{ transitionDelay: '.24s' }}>
          <div className="step-n">4</div>
          <h4>Shop &amp; save</h4>
          <p>Get notified, share your list, and buy at the best price.</p>
        </div>
      </div>
    </section>
  );
}
