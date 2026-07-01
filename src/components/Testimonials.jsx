import React from 'react';

const testimonialsData = [
  {
    rating: 5,
    text: "Tawa Resort exceeded all our expectations. The Lakeview Cottage was absolutely magical, and waking up to the mist rising from the lake was unforgettable. True 5-star comfort in the lap of nature!",
    name: "Rajesh Malhotra",
    location: "Pune, India",
    initials: "RM"
  },
  {
    rating: 5,
    text: "The glamping experience in the Tent House was incredible. Extremely luxurious, pristine, and the bonfire under the starry Bhor sky was perfect. The service is prompt, personal, and highly professional.",
    name: "Sneha Gokhale",
    location: "Mumbai, India",
    initials: "SG"
  },
  {
    rating: 5,
    text: "Breathtaking surroundings, impeccable hospitality, and superb food. The infinity pool overlooking the green valley is a masterpiece. Tawa Resort is a world-class escape.",
    name: "Vikram Sethi",
    location: "Bangalore, India",
    initials: "VS"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section theme-charcoal reveal">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="section-subtitle">Guest Reviews</span>
          <h2 className="section-title">Whispers of Luxury</h2>
          <p className="section-desc">Hear what our distinguished guests have to say about their five-star retreat experience at Tawa Resort.</p>
        </div>

        <div className="testimonials-grid">
          {testimonialsData.map((test, idx) => (
            <div key={idx} className="testimonial-card glass-panel">
              <i className="fa-solid fa-quote-right testimonial-quote-icon"></i>
              <div className="testimonial-stars">
                {Array.from({ length: test.rating }).map((_, i) => (
                  <i key={i} className="fa-solid fa-star"></i>
                ))}
              </div>
              <p className="testimonial-text">"{test.text}"</p>
              
              <div className="testimonial-author">
                <div className="testimonial-author-avatar">
                  {test.initials}
                </div>
                <div className="testimonial-author-name">
                  <h4>{test.name}</h4>
                  <p>{test.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
