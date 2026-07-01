import React, { useState, useEffect } from 'react';

export default function Header({ onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuActive, setMenuActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuActive(!menuActive);
  const closeMenu = () => setMenuActive(false);

  return (
    <header className={scrolled ? 'scrolled' : ''}>
      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <a href="#hero" className="logo" onClick={closeMenu}>TAWA<span>RESORT</span></a>
        
        <nav className={`nav-menu ${menuActive ? 'active' : ''}`}>
          <a href="#about" className="nav-link" onClick={closeMenu}>About</a>
          <a href="#rooms" className="nav-link" onClick={closeMenu}>Rooms</a>
          <a href="#amenities" className="nav-link" onClick={closeMenu}>Amenities</a>
          <a href="#gallery" className="nav-link" onClick={closeMenu}>Gallery</a>
          <a href="#attractions" className="nav-link" onClick={closeMenu}>Attractions</a>
          <a href="#testimonials" className="nav-link" onClick={closeMenu}>Reviews</a>
          <a href="#contact" className="nav-link" onClick={closeMenu}>Contact</a>
          <div className="nav-btn">
            <button className="btn btn-primary" onClick={() => { closeMenu(); onOpenBooking(); }}>Book Your Stay</button>
          </div>
        </nav>

        <div className={`menu-toggle ${menuActive ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </header>
  );
}
