import { createContext, useContext, useState, useEffect } from 'react';
import { X } from 'lucide-react';

const TrailerContext = createContext();

export const useTrailer = () => useContext(TrailerContext);

export const TrailerProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [trailerUrl, setTrailerUrl] = useState('');

  const openTrailer = (url) => {
    setTrailerUrl(url);
    setIsOpen(true);
  };

  const closeTrailer = () => {
    setIsOpen(false);
    setTimeout(() => setTrailerUrl(''), 300); // clear after animation
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <TrailerContext.Provider value={{ openTrailer, closeTrailer }}>
      {children}
      
      {/* Cinematic Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center animate-in fade-in duration-300">
          {/* Backdrop Blur */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={closeTrailer}
          ></div>
          
          {/* Video Container */}
          <div className="relative w-full max-w-5xl aspect-video mx-4 z-10 bg-black rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 animate-in zoom-in-95 duration-300">
            <button 
              onClick={closeTrailer}
              className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/50 hover:bg-bms-red rounded-full flex items-center justify-center text-white backdrop-blur-sm transition-colors border border-white/20"
            >
              <X className="w-6 h-6" />
            </button>
            <iframe 
              src={`${trailerUrl}?autoplay=1&controls=1&modestbranding=1&rel=0`}
              title="Movie Trailer"
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </TrailerContext.Provider>
  );
};
