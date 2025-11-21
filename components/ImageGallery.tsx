import React, { useState } from 'react';

interface ImageGalleryProps {
  images: string[];
  videoUrl?: string;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({ images, videoUrl }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  // If video is showing, activeIndex doesn't matter for main display
  
  return (
    <div className="space-y-4">
      {/* Main View */}
      <div className="relative w-full h-64 md:h-96 bg-gray-100 rounded-lg overflow-hidden group">
        {showVideo && videoUrl ? (
           <div className="w-full h-full flex items-center justify-center bg-black text-white">
             <p>Video Player Simulation (URL: {videoUrl})</p>
             <button 
                onClick={() => setShowVideo(false)}
                className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white hover:bg-black/70"
             >
               <i className="fas fa-times"></i>
             </button>
           </div>
        ) : (
          <img 
            src={images[activeIndex]} 
            alt="Property Main" 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        )}
        
        {!showVideo && (
          <>
            <button 
              onClick={(e) => { e.stopPropagation(); setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1)); }}
              className="absolute top-1/2 left-2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full"
            >
              <i className="fas fa-chevron-left"></i>
            </button>
            <button 
              onClick={(e) => { e.stopPropagation(); setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1)); }}
              className="absolute top-1/2 right-2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full"
            >
              <i className="fas fa-chevron-right"></i>
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto py-2">
        {images.map((img, idx) => (
          <button 
            key={idx}
            onClick={() => { setShowVideo(false); setActiveIndex(idx); }}
            className={`relative flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 ${activeIndex === idx && !showVideo ? 'border-secondary' : 'border-transparent'}`}
          >
            <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
          </button>
        ))}
        {videoUrl && (
          <button 
            onClick={() => setShowVideo(true)}
            className={`relative flex-shrink-0 w-20 h-20 rounded-md overflow-hidden border-2 bg-gray-900 flex items-center justify-center ${showVideo ? 'border-secondary' : 'border-transparent'}`}
          >
            <i className="fas fa-play text-white text-xl"></i>
          </button>
        )}
      </div>
    </div>
  );
};