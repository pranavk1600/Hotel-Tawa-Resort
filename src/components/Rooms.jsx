import React from 'react';

const roomsData = [
  {
    id: 'cottage',
    title: 'Lakeview Cottage',
    price: '₹5,999',
    img: '/photo/room_lake.png',
    desc: 'A premium wooden cottage featuring rustic elegance, a cozy king-sized bed, and a private wooden deck offering a direct view of the serene lake.',
    features: [
      { icon: 'fa-bed', text: 'King Bed' },
      { icon: 'fa-mountain-sun', text: 'Lake View' },
      { icon: 'fa-square', text: '450 sqft' }
    ]
  },
  {
    id: 'tent',
    title: 'Luxury Tent House',
    price: '₹4,499',
    img: '/photo/room_tent.png',
    desc: 'Experience glamping at its finest. A weather-proof canvas tent house set up on a wooden platform, offering close connection with the forest.',
    features: [
      { icon: 'fa-bed', text: 'Queen Bed' },
      { icon: 'fa-tree', text: 'Forest View' },
      { icon: 'fa-square', text: '350 sqft' }
    ]
  },
  {
    id: 'suite',
    title: 'Premium Suite Room',
    price: '₹7,999',
    img: '/photo/room_suite.png',
    desc: 'Our most spacious accommodation. Features panoramic wall-sized windows, a sophisticated lounge area, and ultra-luxury bathroom fittings.',
    features: [
      { icon: 'fa-bed', text: 'Super King' },
      { icon: 'fa-panorama', text: 'Panoramic View' },
      { icon: 'fa-square', text: '650 sqft' }
    ]
  }
];

export default function Rooms({ onBookRoom }) {
  return (
    <section id="rooms" className="section theme-charcoal reveal">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="section-subtitle">Our Accommodations</span>
          <h2 className="section-title">Luxury Rooms & Cottages</h2>
          <p className="section-desc">Each accommodation option at Tawa Resort is meticulously designed to provide private spaces, breathtaking views, and modern comforts.</p>
        </div>

        <div className="rooms-grid">
          {roomsData.map(room => (
            <div key={room.id} className="room-card glass-panel">
              <div className="room-img">
                <img src={room.img} alt={room.title} loading="lazy" />
                <div className="room-price glass-panel">{room.price}<span>/ night</span></div>
              </div>
              <div className="room-content">
                <h3 className="room-title">{room.title}</h3>
                <p className="room-desc">{room.desc}</p>
                <ul className="room-features">
                  {room.features.map((feat, idx) => (
                    <li key={idx}>
                      <i className={`fa-solid ${feat.icon}`}></i> {feat.text}
                    </li>
                  ))}
                </ul>
                <div className="room-actions">
                  <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => onBookRoom(room.id)}>
                    Book Your Stay
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
