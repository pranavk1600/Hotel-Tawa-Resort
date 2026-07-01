import React from 'react';

export default function WhatsAppButton() {
  const whatsappUrl = "https://wa.me/919850425466?text=Hello%20Hotel%20Tawa%20Resort%2C%20I%20would%20like%20to%20know%20more%20about%20your%20rooms%20and%20booking%20availability.";

  return (
    <a 
      href={whatsappUrl} 
      className="whatsapp-float" 
      target="_blank" 
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <i className="fa-brands fa-whatsapp"></i>
    </a>
  );
}
