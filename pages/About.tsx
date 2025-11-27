import React from 'react';
import { useApp } from '../context/AppContext';

const About: React.FC = () => {
  const { content } = useApp();

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Image Side */}
          <div className="relative order-2 md:order-1">
            <div className="aspect-[4/5] w-full rounded-sm overflow-hidden bg-gray-200 dark:bg-gray-800 relative z-10">
              <img 
                src={content.about.profileImage} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-gray-900 dark:border-white z-0 hidden md:block" />
          </div>

          {/* Text Side */}
          <div className="order-1 md:order-2">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 dark:text-white mb-8">
              {content.about.title}
            </h1>
            
            <div className="prose prose-lg dark:prose-invert text-gray-600 dark:text-gray-300 mb-8 whitespace-pre-wrap">
              {content.about.content}
            </div>

            
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default About;