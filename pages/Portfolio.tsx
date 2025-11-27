import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import Lightbox from '../components/Lightbox';
import { Grid, Layers } from 'lucide-react';

type ViewMode = 'grid' | 'masonry';

const Portfolio: React.FC = () => {
  const { photos } = useApp();
  const [activeCategory, setActiveCategory] = useState('Blue Style');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  // Extract unique categories (Ensuring Blue Style is primary)
  const categories = useMemo(() => {
    const cats = new Set(photos.map(p => p.category));
    // Ensure Blue Style comes first if it exists, remove 'All' if we only want specific cats
    const uniqueCats = Array.from(cats);
    if (uniqueCats.includes('Blue Style')) {
       return ['Blue Style', ...uniqueCats.filter(c => c !== 'Blue Style')];
    }
    return uniqueCats;
  }, [photos]);

  // Filter photos
  const filteredPhotos = useMemo(() => {
    return photos.filter(p => p.category === activeCategory);
  }, [activeCategory, photos]);

  const openLightbox = (index: number) => setSelectedPhotoIndex(index);
  const closeLightbox = () => setSelectedPhotoIndex(null);
  
  const nextPhoto = () => {
    if (selectedPhotoIndex !== null && selectedPhotoIndex < filteredPhotos.length - 1) {
      setSelectedPhotoIndex(selectedPhotoIndex + 1);
    }
  };

  const prevPhoto = () => {
    if (selectedPhotoIndex !== null && selectedPhotoIndex > 0) {
      setSelectedPhotoIndex(selectedPhotoIndex - 1);
    }
  };

  return (
    <div className="min-h-screen pt-12 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-6">Portfolio</h1>
        <p className="max-w-2xl mx-auto text-gray-500 dark:text-gray-400">
          A curated collection of my work.
        </p>
      </div>

      {/* Controls: Categories & View Toggle */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
        
        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 
                ${activeCategory === cat 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* View Toggles */}
        <div className="flex bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-md transition-all ${
              viewMode === 'grid' 
                ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm' 
                : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
            title="Grid View"
          >
            <Grid size={20} />
          </button>
          <button
            onClick={() => setViewMode('masonry')}
            className={`p-2 rounded-md transition-all ${
              viewMode === 'masonry' 
                ? 'bg-white dark:bg-gray-700 text-blue-600 dark:text-blue-400 shadow-sm' 
                : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
            title="Masonry View"
          >
            <Layers size={20} />
          </button>
        </div>
      </div>

      {/* Gallery Content */}
      {viewMode === 'grid' ? (
        /* Modern Uniform Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo, index) => (
            <div 
              key={photo.id} 
              className="group cursor-zoom-in relative aspect-[4/5] overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 shadow-sm hover:shadow-xl transition-shadow duration-300"
              onClick={() => openLightbox(index)}
            >
              <img 
                src={photo.url} 
                alt={photo.title}
                loading="lazy"
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                 <h3 className="text-white font-serif text-lg font-bold translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{photo.title}</h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Masonry Grid */
        <div className="masonry-grid">
          {filteredPhotos.map((photo, index) => (
            <div 
              key={photo.id} 
              className="break-inside-avoid mb-6 group cursor-zoom-in"
              onClick={() => openLightbox(index)}
            >
              <div className="relative overflow-hidden rounded-lg bg-gray-200 dark:bg-gray-800">
                <img 
                  src={photo.url} 
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-auto object-cover transform transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-end p-6 opacity-0 group-hover:opacity-100">
                  <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="font-serif text-lg font-bold">{photo.title}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredPhotos.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-500 dark:text-gray-400">No photos found in this category.</p>
        </div>
      )}

      {/* Lightbox */}
      {selectedPhotoIndex !== null && (
        <Lightbox 
          photo={filteredPhotos[selectedPhotoIndex]}
          onClose={closeLightbox}
          onNext={nextPhoto}
          onPrev={prevPhoto}
          hasNext={selectedPhotoIndex < filteredPhotos.length - 1}
          hasPrev={selectedPhotoIndex > 0}
        />
      )}
    </div>
  );
};

export default Portfolio;
