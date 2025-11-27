import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
  const { content, photos } = useApp();
  const featuredPhotos = photos.slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] w-full overflow-hidden flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={content.home.heroImage} 
            alt="Hero Background" 
            className="w-full h-full object-cover transition-transform duration-[20s] hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/40 dark:bg-black/60" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 animate-fade-in-up">
            {content.home.heroTitle}
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 mb-8 font-light tracking-wide animate-fade-in-up delay-100">
            {content.home.heroSubtitle}
          </p>
          <Link 
            to="/portfolio"
            className="inline-flex items-center px-8 py-3 bg-white text-black font-medium text-sm tracking-widest uppercase hover:bg-gray-100 transition-colors animate-fade-in-up delay-200"
          >
            {content.home.heroButtonText}
            <ArrowRight size={16} className="ml-2" />
          </Link>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white">Latest Works</h2>
            <div className="h-1 w-20 bg-blue-500 mt-4"></div>
          </div>
          <Link to="/portfolio" className="text-sm font-medium text-gray-500 hover:text-blue-600 dark:text-gray-400 transition-colors">
            View All Works &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPhotos.map((photo) => (
            <Link to="/portfolio" key={photo.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-200 dark:bg-gray-800 rounded-sm">
                <img 
                  src={photo.url} 
                  alt={photo.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
              <div className="mt-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-blue-500 transition-colors">
                  {photo.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{photo.category}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;