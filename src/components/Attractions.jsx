import React from 'react';

const attractionsData = [
  {
    title: 'Bhatghar Dam',
    distance: '9 KM from Resort',
    img: '/photo/attract_dam.png',
    desc: 'One of the oldest dams in the region, offering sweeping views of vast blue waters surrounded by green rolling hills. A perfect spot for photography and sunsets.'
  },
  {
    title: 'Necklace Point',
    distance: '12 KM from Resort',
    img: '/photo/attract_neck.png',
    desc: 'A spectacular viewpoint where the Nira and Gunjawani rivers meet, forming a beautiful curve resembling a sparkling necklace against green valleys.'
  },
  {
    title: 'Bhor Rajwada',
    distance: '6 KM from Resort',
    img: '/photo/attract_raj.png',
    desc: 'A historic royal palace that showcases a grand blend of Maharashtrian and British architectural styles, famous for wooden carvings and heritage movie shoots.'
  }
];

export default function Attractions() {
  return (
    <section id="attractions" className="section theme-ivory reveal">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="section-subtitle">Explore Bhor</span>
          <h2 className="section-title">Nearby Scenic Attractions</h2>
          <p className="section-desc">Bhor is rich in historical heritage and natural beauty. Take short day trips from the resort to explore these popular spots.</p>
        </div>

        <div className="attractions-grid">
          {attractionsData.map((attract, idx) => (
            <div key={idx} className="attraction-card">
              <div className="attraction-img">
                <img src={attract.img} alt={attract.title} loading="lazy" />
              </div>
              <div className="attraction-content">
                <span className="attraction-distance">
                  <i className="fa-solid fa-car"></i> {attract.distance}
                </span>
                <h3 className="attraction-title">{attract.title}</h3>
                <p className="attraction-desc">{attract.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
