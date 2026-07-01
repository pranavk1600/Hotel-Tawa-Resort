import React from 'react';

export default function Footer({ onOpenBooking }) {
  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>TAWA<span>RESORT</span></h3>
            <p>An upscale eco-retreat in Bhor, Pune offering luxury stay options, infinity pool experiences, and memorable moments closer to nature.</p>
            <div className="social-links">
              <a href="#" className="social-link"><i className="fa-brands fa-facebook-f"></i></a>
              <a href="#" className="social-link"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="social-link"><i className="fa-brands fa-twitter"></i></a>
              <a href="#" className="social-link"><i className="fa-brands fa-youtube"></i></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul className="footer-links">
              <li><a href="#about">About Resort</a></li>
              <li><a href="#rooms">Rooms & Suites</a></li>
              <li><a href="#amenities">Resort Amenities</a></li>
              <li><a href="#gallery">Visual Gallery</a></li>
              <li><a href="#attractions">Nearby Spots</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Useful Links</h4>
            <ul className="footer-links">
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Cancellation Policy</a></li>
              <li><a href="#contact">Contact Support</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); onOpenBooking(); }}>Bookings Center</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Office</h4>
            <p>Tawa Resort Office,<br />Bhatghar Dam Road,<br />Bhor, Pune - 412206,<br />Maharashtra, India</p>
            <p style={{ fontWeight: 600, color: 'var(--champagne-gold)', marginBottom: 0 }}>Reservation Help:</p>
            <p style={{ marginTop: '0.25rem' }}>+91 98765 43210</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Hotel Tawa Resort. All Rights Reserved.</p>
          <p>Designed with <i className="fa-solid fa-heart" style={{ color: 'var(--champagne-gold)' }}></i> for Premium Hospitality.</p>
        </div>
      </div>
    </footer>
  );
}
