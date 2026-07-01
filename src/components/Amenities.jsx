import React from 'react';

const amenitiesData = [
  { icon: 'fa-water', title: 'Infinity Pool', desc: 'A gorgeous infinity swimming pool looking out onto misty green valleys.' },
  { icon: 'fa-utensils', title: 'Fine Dining', desc: 'Experience farm-to-table fresh ingredients and rich local Maharashtrian dishes.' },
  { icon: 'fa-fire', title: 'Bonfire Nights', desc: 'Warm, crackling bonfires under a clear, star-studded sky every evening.' },
  { icon: 'fa-wifi', title: 'High-Speed WiFi', desc: 'Stay seamlessly connected even while nestled in the middle of nature.' },
  { icon: 'fa-bicycle', title: 'Outdoor Trekking', desc: 'Guided walks and exploration trails around Bhor\'s scenic locations.' },
  { icon: 'fa-gamepad', title: 'Indoor Games', desc: 'Enjoy pool, table tennis, carrom, and board games in our central lounge.' },
  { icon: 'fa-child', title: 'Kids Play Zone', desc: 'A fun-filled, safe play area for kids to enjoy outdoor and indoor tasks.' },
  { icon: 'fa-car', title: 'Free Valet Parking', desc: 'Secure parking space inside the resort premises for all guests.' }
];

export default function Amenities() {
  return (
    <section id="amenities" className="section theme-ivory reveal">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="section-subtitle">Resort Amenities</span>
          <h2 className="section-title">Crafted For Your Relaxation</h2>
          <p className="section-desc">From premium leisure activities to cozy evening gatherings, we offer a range of amenities designed to make your stay memorable.</p>
        </div>

        <div className="amenities-grid">
          {amenitiesData.map((amenity, idx) => (
            <div key={idx} className="amenity-card">
              <div className="amenity-icon">
                <i className={`fa-solid ${amenity.icon}`}></i>
              </div>
              <h3 className="amenity-title">{amenity.title}</h3>
              <p className="amenity-desc">{amenity.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
