import React, { useState, useEffect } from 'react';

export default function BookingModal({ isOpen, onClose, selectedRoom }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkIn: '',
    checkOut: '',
    roomType: '',
    guests: '2'
  });

  // Sync selectedRoom prop to state
  useEffect(() => {
    if (selectedRoom) {
      setFormData(prev => ({ ...prev, roomType: selectedRoom }));
    } else {
      setFormData(prev => ({ ...prev, roomType: '' }));
    }
  }, [selectedRoom, isOpen]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    // Map check-in to checkIn, room-type to roomType, etc.
    let key = id;
    if (id === 'check-in') key = 'checkIn';
    if (id === 'check-out') key = 'checkOut';
    if (id === 'room-type') key = 'roomType';
    if (id === 'booking-name') key = 'name';
    if (id === 'booking-email') key = 'email';
    if (id === 'booking-phone') key = 'phone';
    
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const roomsList = {
      cottage: 'Lakeview Cottage',
      tent: 'Luxury Tent House',
      suite: 'Premium Suite Room'
    };
    const roomFriendlyName = roomsList[formData.roomType] || formData.roomType;
    alert(`Booking Request Received!\nThank you, ${formData.name}. We have logged your request for the ${roomFriendlyName}. Our booking coordinator will reach out within 24 hours to confirm your stay.`);
    onClose();
    setFormData({
      name: '',
      email: '',
      phone: '',
      checkIn: '',
      checkOut: '',
      roomType: '',
      guests: '2'
    });
  };

  if (!isOpen) return null;

  return (
    <div id="booking-modal" className="modal active">
      <div className="modal-container glass-panel">
        <div className="modal-header">
          <h3>Reserve Your Stay</h3>
          <p>Hotel Tawa Resort, Bhor, Pune</p>
          <span className="modal-close close-booking" onClick={onClose}>&times;</span>
        </div>
        <div className="modal-body">
          <form id="booking-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="booking-name" className="form-label">Full Name</label>
              <input 
                type="text" 
                id="booking-name" 
                className="form-input" 
                placeholder="Your Name" 
                value={formData.name}
                onChange={handleChange}
                required 
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="booking-email" className="form-label">Email Address</label>
                <input 
                  type="email" 
                  id="booking-email" 
                  className="form-input" 
                  placeholder="your@email.com" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="booking-phone" className="form-label">Phone Number</label>
                <input 
                  type="tel" 
                  id="booking-phone" 
                  className="form-input" 
                  placeholder="+91 99999 99999" 
                  value={formData.phone}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="check-in" className="form-label">Check-In Date</label>
                <input 
                  type="date" 
                  id="check-in" 
                  className="form-input" 
                  value={formData.checkIn}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="check-out" className="form-label">Check-Out Date</label>
                <input 
                  type="date" 
                  id="check-out" 
                  className="form-input" 
                  value={formData.checkOut}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="room-type" className="form-label">Accommodation Type</label>
                <select 
                  id="room-type" 
                  className="form-input" 
                  value={formData.roomType}
                  onChange={handleChange}
                  required
                >
                  <option value="" disabled>Select Room</option>
                  <option value="cottage">Lakeview Cottage (₹5,999/night)</option>
                  <option value="tent">Luxury Tent House (₹4,499/night)</option>
                  <option value="suite">Premium Suite Room (₹7,999/night)</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="guests" className="form-label">Total Guests</label>
                <select 
                  id="guests" 
                  className="form-input" 
                  value={formData.guests}
                  onChange={handleChange}
                  required
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5+">5+ Guests</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Submit Booking Request
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
