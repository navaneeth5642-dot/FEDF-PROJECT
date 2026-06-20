import React from 'react';

const TICKS = [
  { t: '🎧 Sony WH-1000XM5 dropped ₹8,000!', cls: 'tick-down' },
  { t: '📱 iPhone 15 Pro — 12% price drop', cls: 'tick-down' },
  { t: '📺 Samsung QLED — Only 2 left!', cls: 'tick-warn' },
  { t: '🌀 Dyson V12 — 23% off today', cls: 'tick-down' },
  { t: '🍳 Philips Air Fryer — Out of stock', cls: 'tick-up' },
  { t: '👟 Nike Air Max — ₹1,000 off', cls: 'tick-down' },
  { t: '📚 Atomic Habits — Best price ever!', cls: 'tick-down' },
  { t: '🎵 AirPods Pro 2 — Only 3 remaining', cls: 'tick-warn' },
];

export default function Ticker() {
  // Duplicate for seamless loop animation
  const doubleTicks = [...TICKS, ...TICKS];

  return (
    <div className="ticker" style={{ position: 'relative', zIndex: 1, marginTop: '64px' }}>
      <div className="ticker-inner">
        {doubleTicks.map((tick, index) => (
          <span key={index} className={`tick-item ${tick.cls}`}>
            <i className="fa-solid fa-circle-dot" style={{ fontSize: '7px' }}></i>
            {tick.t}
          </span>
        ))}
      </div>
    </div>
  );
}
