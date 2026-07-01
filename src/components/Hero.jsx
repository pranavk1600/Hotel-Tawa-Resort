import React from 'react';

export default function Hero({ onOpenBooking }) {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <p className="hero-tagline">Experience Nature, Comfort & Luxury.</p>
        
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={onOpenBooking}>Book Your Stay</button>
          <a href="#about" className="btn btn-outline">Explore Resort</a>
        </div>
      </div>

      <a href="#about" className="hero-scroll-indicator">
        Explore
        <span></span>
      </a>
    </section>
  );
}
