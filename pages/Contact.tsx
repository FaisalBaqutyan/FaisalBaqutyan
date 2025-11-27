import React from 'react';
import { useApp } from '../context/AppContext';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const { content, config } = useApp();

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 px-4">
      <div className="max-w-4xl w-full bg-white dark:bg-gray-900 p-8 md:p-12 shadow-xl rounded-sm border border-gray-100 dark:border-gray-800">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">{content.contact.title}</h1>
          <p className="text-gray-500 dark:text-gray-400">{content.contact.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">Direct Contact</h3>
            
            <div className="flex items-start space-x-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-full text-blue-600 dark:text-blue-400">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Email</p>
                <a href={`mailto:${config.socialLinks.email}`} className="text-gray-500 dark:text-gray-400 hover:text-blue-500 transition-colors">
                  {config.socialLinks.email}
                </a>
              </div>
            </div>

            <div className="flex items-start space-x-4">
               <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-full text-blue-600 dark:text-blue-400">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Location</p>
                <p className="text-gray-500 dark:text-gray-400">Jeddah - Saudia Arabia</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
               <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-full text-blue-600 dark:text-blue-400">
                <Phone size={20} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">Phone</p>
                <p className="text-gray-500 dark:text-gray-400">+966 56 885 1018</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <h3 className="text-xl font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">Send a Message</h3>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
              <input type="text" id="name" className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Your Name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input type="email" id="email" className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="your@email.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
              <textarea id="message" rows={4} className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="Tell me about your project..."></textarea>
            </div>
            <button className="w-full py-3 bg-gray-900 dark:bg-white text-white dark:text-black font-medium tracking-wide uppercase hover:opacity-90 transition-opacity">
              Send Message
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};

export default Contact;