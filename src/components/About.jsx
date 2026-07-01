import React from 'react';

export default function About() {
  return (
    <section id="about" className="section theme-ivory reveal">
      <div className="container">
        <div className="about-grid">
          <div className="about-text">
            <span className="section-subtitle">Welcome to Sanctuary</span>
            <h2 className="section-title">Escape into the lap of serene nature</h2>
            <p>Tawa Resort is a premium eco-haven tucked away in the majestic hills of Bhor, Pune. Located just a short drive from the city, our resort is surrounded by lush green valleys, pristine waters, and the pure, soothing sounds of nature.</p>
            <p>We pride ourselves on offering a harmonious blend of rustic charm and contemporary luxury. Whether you're relaxing on the private deck of our Lakeview Cottage, sitting by a crackling evening bonfire, or exploring historic local palaces, Tawa Resort offers an unforgettable escape to rejuvenate your mind, body, and soul.</p>
            <a href="#rooms" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>View Accommodations</a>
          </div>
          <div className="about-image">
            <img src="/photo/about.png" alt="Hotel Tawa Resort Landscape" loading="lazy" />
            <div className="about-badge glass-panel">
              <h3>4.8 <i className="fa-solid fa-star" style={{ color: 'var(--champagne-gold)', fontSize: '1.5rem' }}></i></h3>
              <p>Guest Rating on Google Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
