import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    const key = id.replace('contact-', '');
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your inquiry has been sent. The Tawa Resort team will contact you shortly.`);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const ownerPhone = "+91 98504 25466";
  const ownerEmail = "owner@tawaresort.com";
  const whatsappUrl = `https://wa.me/919850425466?text=Hello%20Hotel%20Tawa%20Resort%2C%20I%20would%20like%20to%20know%20more%20about%20your%20rooms%20and%20booking%20availability.`;

  return (
    <section id="contact" className="section theme-ivory reveal">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="section-subtitle">Reach Us</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-desc">Have questions about stays, bookings, or group packages? Send us a message or connect directly with our owner.</p>
        </div>

        <div className="contact-grid">
          {/* Column 1: Meet the Owner & Map */}
          <div className="contact-info">
            
            {/* Meet the Owner Card */}
            <div className="owner-card glass-panel">
              <div className="owner-photo-wrapper">
                <img src="/photo/owner_profile.png" alt="Hotel Tawa Resort Owner" loading="lazy" />
              </div>
              <h3 className="owner-name">Owner Name</h3>
              <p className="owner-title">Hotel Owner</p>
              
              <div className="owner-divider"></div>
              
              <p className="owner-quote">
                "Thank you for visiting Hotel Tawa Resort. We look forward to welcoming you and making your stay unforgettable."
              </p>
              
              <div className="owner-contact-details">
                <a href={`tel:${ownerPhone.replace(/\s+/g, '')}`}>
                  <i className="fa-solid fa-phone"></i> {ownerPhone}
                </a>
                <a href={`mailto:${ownerEmail}`}>
                  <i className="fa-solid fa-envelope"></i> {ownerEmail}
                </a>
              </div>
              
              <div className="owner-actions">
                <a href={`tel:${ownerPhone.replace(/\s+/g, '')}`} className="btn btn-primary">
                  Call Now
                </a>
                <a href={whatsappUrl} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="map-wrapper">
              <iframe 
                src="https://maps.google.com/maps?q=Tawa%20Back%20Water%20Resort,%20Pasure,%20Bhor,%20Pune&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                allowFullScreen="" 
                loading="lazy" 
                title="Google Maps Location of Tawa Resort Bhor"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}>
              </iframe>
            </div>
          </div>

          {/* Column 2: Contact Form */}
          <form id="contact-form" className="contact-form-panel glass-panel" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">Full Name</label>
              <input 
                type="text" 
                id="contact-name" 
                className="form-input" 
                placeholder="John Doe" 
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">Email Address</label>
                <input 
                  type="email" 
                  id="contact-email" 
                  className="form-input" 
                  placeholder="john@example.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-phone" className="form-label">Phone Number</label>
                <input 
                  type="tel" 
                  id="contact-phone" 
                  className="form-input" 
                  placeholder="+91 99999 99999" 
                  value={formData.phone}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message" className="form-label">Your Message</label>
              <textarea 
                id="contact-message" 
                className="form-input" 
                placeholder="Tell us about your plans or ask any questions..." 
                value={formData.message}
                onChange={handleChange}
                required 
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
}
