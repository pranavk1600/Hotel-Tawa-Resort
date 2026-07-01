document.addEventListener('DOMContentLoaded', () => {
  // --- MOBILE MENU ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // --- HEADER SCROLL EFFECT ---
  const header = document.querySelector('header');
  const scrollThreshold = 50;

  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- INTERSECTION OBSERVER FOR REVEAL ANIMATIONS ---
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stop observing once revealed
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // --- LIGHTBOX GALLERY ---
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
  const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  if (galleryItems.length && lightbox && lightboxImg) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').getAttribute('src');
        lightboxImg.setAttribute('src', imgSrc);
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Stop page scrolling
      });
    });

    const closeLightbox = () => {
      lightbox.style.display = 'none';
      lightboxImg.setAttribute('src', '');
      document.body.style.overflow = '';
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.style.display === 'flex') {
        closeLightbox();
      }
    });
  }

  // --- BOOKING MODAL ---
  const bookingModal = document.getElementById('booking-modal');
  const openBookingBtns = document.querySelectorAll('.open-booking');
  const closeBookingBtn = document.querySelector('.close-booking');

  if (bookingModal) {
    const openModal = (e) => {
      e.preventDefault();
      // Optional: prefill room type if clicked from a room card
      const roomCard = e.target.closest('.room-card');
      const roomSelect = document.getElementById('room-type');
      if (roomCard && roomSelect) {
        const roomTitle = roomCard.querySelector('.room-title').textContent.trim();
        // Match selection option value
        for (let option of roomSelect.options) {
          if (option.text.includes(roomTitle) || roomTitle.includes(option.text)) {
            roomSelect.value = option.value;
            break;
          }
        }
      }
      bookingModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
      bookingModal.classList.remove('active');
      document.body.style.overflow = '';
    };

    openBookingBtns.forEach(btn => btn.addEventListener('click', openModal));
    if (closeBookingBtn) {
      closeBookingBtn.addEventListener('click', closeModal);
    }

    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) {
        closeModal();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && bookingModal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // --- CONTACT & BOOKING FORM SUBMISSION ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      alert(`Thank you, ${name}! Your inquiry has been sent. The Tawa Resort team will contact you shortly.`);
      contactForm.reset();
    });
  }

  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('booking-name').value;
      const room = document.getElementById('room-type').options[document.getElementById('room-type').selectedIndex].text;
      
      alert(`Booking Request Received!\nThank you, ${name}. We have logged your request for the ${room}. Our booking coordinator will reach out within 24 hours to confirm your stay.`);
      
      if (bookingModal) {
        bookingModal.classList.remove('active');
        document.body.style.overflow = '';
      }
      bookingForm.reset();
    });
  }
});
