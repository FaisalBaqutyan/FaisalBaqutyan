import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Photo } from '../types';

interface LightboxProps {
  photo: Photo;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}

const Lightbox: React.FC<LightboxProps> = ({ photo, onClose, onNext, onPrev, hasNext, hasPrev }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && hasNext) onNext();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNext, onPrev, hasNext, hasPrev]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm">
      
      {/* Close Button */}
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors p-2 z-60"
      >
        <X size={32} />
      </button>

      {/* Navigation Buttons */}
      {hasPrev && (
        <button 
          onClick={(e) => { e.stopPropagation(); onPrev(); }}
          className="absolute left-4 text-white/70 hover:text-white p-4 hidden md:block"
        >
          <ChevronLeft size={48} />
        </button>
      )}

      {hasNext && (
        <button 
          onClick={(e) => { e.stopPropagation(); onNext(); }}
          className="absolute right-4 text-white/70 hover:text-white p-4 hidden md:block"
        >
          <ChevronRight size={48} />
        </button>
      )}

      {/* Image Container */}
      <div className="max-w-6xl max-h-[85vh] p-4 flex flex-col items-center">
        <img 
          src={photo.url} 
          alt={photo.title} 
          className="max-h-[70vh] md:max-h-[80vh] object-contain shadow-2xl rounded-sm"
        />
        <div className="mt-4 text-center">
          <h3 className="text-xl font-serif text-white tracking-wide">{photo.title}</h3>
          {photo.description && (
            <p className="text-gray-400 mt-1 text-sm">{photo.description}</p>
          )}
          <span className="inline-block mt-2 px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300 uppercase tracking-wider">
            {photo.category}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Lightbox;