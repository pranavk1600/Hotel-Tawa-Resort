import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import Attractions from './components/Attractions';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import LightboxModal from './components/LightboxModal';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [lightboxImg, setLightboxImg] = useState(null);

  // Intersection Observer for scroll-triggered reveal animations
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    revealElements.forEach(el => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  // Lock body scroll when modals are open
  useEffect(() => {
    if (bookingOpen || lightboxImg) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [bookingOpen, lightboxImg]);

  const handleOpenBooking = () => {
    setSelectedRoom(null);
    setBookingOpen(true);
  };

  const handleBookRoom = (roomId) => {
    setSelectedRoom(roomId);
    setBookingOpen(true);
  };

  return (
    <>
      <Header onOpenBooking={handleOpenBooking} />
      
      <main>
        <Hero onOpenBooking={handleOpenBooking} />
        <About />
        <Rooms onBookRoom={handleBookRoom} />
        <Amenities />
        <Gallery onOpenLightbox={(src) => setLightboxImg(src)} />
        <Attractions />
        <Testimonials />
        <Contact />
      </main>

      <Footer onOpenBooking={handleOpenBooking} />

      <BookingModal 
        isOpen={bookingOpen} 
        onClose={() => setBookingOpen(false)} 
        selectedRoom={selectedRoom} 
      />

      <LightboxModal 
        imgSrc={lightboxImg} 
        onClose={() => setLightboxImg(null)} 
      />

      <WhatsAppButton />
    </>
  );
}
