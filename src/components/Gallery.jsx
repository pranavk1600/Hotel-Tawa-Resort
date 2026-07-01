import React from 'react';

const galleryImages = [
  { src: '/photo/gallery_pool.png', alt: 'Infinity Pool overlooking Mountains' },
  { src: '/photo/gallery_dining.png', alt: 'Resort Outdoor Dining under String Lights' },
  { src: '/photo/gallery_bonfire.png', alt: 'Evening Bonfire seating Lounge' },
  { src: '/photo/gallery_sunset.png', alt: 'Sunrise view over misty lake and hills' }
];

export default function Gallery({ onOpenLightbox }) {
  return (
    <section id="gallery" className="section theme-charcoal reveal">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="section-subtitle">Visual Tour</span>
          <h2 className="section-title">Moments from Tawa Resort</h2>
          <p className="section-desc">Take a glance at the scenery, architecture, and cozy spaces that make our resort a beautiful retreat.</p>
        </div>

        <div className="gallery-grid">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="gallery-item" onClick={() => onOpenLightbox(img.src)}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery-overlay">
                <div className="gallery-icon">
                  <i className="fa-solid fa-magnifying-glass-plus"></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
