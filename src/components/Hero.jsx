import React, { useState, useEffect } from 'react';

export default function Hero({ children }) {
  const [users, setUsers] = useState(0);
  const [items, setItems] = useState(0);
  const [saved, setSaved] = useState(0);

  useEffect(() => {
    // Animate users from 0 to 12,000
    let currentUsers = 0;
    const targetUsers = 12000;
    const stepUsers = Math.ceil(targetUsers / 60);
    const usersTimer = setInterval(() => {
      currentUsers += stepUsers;
      if (currentUsers >= targetUsers) {
        setUsers(targetUsers);
        clearInterval(usersTimer);
      } else {
        setUsers(currentUsers);
      }
    }, 24);

    // Animate items from 0 to 3,500,000
    let currentItems = 0;
    const targetItems = 3500000;
    const stepItems = Math.ceil(targetItems / 60);
    const itemsTimer = setInterval(() => {
      currentItems += stepItems;
      if (currentItems >= targetItems) {
        setItems(targetItems);
        clearInterval(itemsTimer);
      } else {
        setItems(currentItems);
      }
    }, 24);

    // Animate money saved (starts and stays at 0, matching original logic)
    setSaved(0);

    return () => {
      clearInterval(usersTimer);
      clearInterval(itemsTimer);
    };
  }, []);

  return (
    <section className="hero" id="login">
      <div className="hero-left fi-anim">
        <div className="hero-badge">
          <div className="pulse"></div> Live Price Tracking Active
        </div>
        <h1>
          Your <span className="grd">Wishlist</span>,<br />
          Supercharged.
        </h1>
        <p className="hero-sub">
          Track prices, get stock alerts, share lists with friends, and move items to cart in one tap. Built for Problem 306.
        </p>
        <div className="hero-btns">
          <a href="#demo" className="hbp">
            <i className="fa-solid fa-heart"></i> View Demo Wishlist
          </a>
          <a href="#alerts" className="hbo">
            <i className="fa-solid fa-bell"></i> See Alerts
          </a>
        </div>
        <div className="hero-stats">
          <div>
            <div className="stat-num">{users.toLocaleString('en-IN')}</div>
            <div className="stat-lbl">Active users</div>
          </div>
          <div>
            <div className="stat-num">{items.toLocaleString('en-IN')}</div>
            <div className="stat-lbl">Items saved</div>
          </div>
          <div>
            <div className="stat-num">₹{saved.toLocaleString('en-IN')}Cr+</div>
            <div className="stat-lbl">Money saved</div>
          </div>
        </div>
      </div>

      <div className="hero-right fi-anim" style={{ transitionDelay: '.12s' }}>
        {children}
      </div>
    </section>
  );
}
