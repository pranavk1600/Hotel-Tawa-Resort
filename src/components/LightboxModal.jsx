import React, { useEffect } from 'react';

export default function LightboxModal({ imgSrc, onClose }) {
  // Close on Escape key press
  useEffect(() => {
    if (!imgSrc) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [imgSrc, onClose]);

  if (!imgSrc) return null;

  return (
    <div 
      id="gallery-lightbox" 
      className="lightbox-modal" 
      style={{ display: 'flex' }}
      onClick={(e) => {
        if (e.target.id === 'gallery-lightbox') onClose();
      }}
    >
      <div className="lightbox-content">
        <span className="lightbox-close" onClick={onClose}>&times;</span>
        <img src={imgSrc} alt="Resort Large View" />
      </div>
    </div>
  );
}
