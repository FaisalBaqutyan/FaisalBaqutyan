import { SiteConfig, PageContent, Photo } from './types';

export const INITIAL_CONFIG: SiteConfig = {
  siteName: "FaisalSES",
  tagline: "Capturing the unspoken moments of life.",
  footerText: "© 2024 FaisalSES Photography. All rights reserved.",
  primaryColor: "#3b82f6",
  darkMode: true,
  socialLinks: {
    instagram: "https://instagram.com",
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    email: "faisal.baqutyan@gmail.com"
  },
  seo: {
    metaDescription: "Professional photography portfolio of FaisalSES specializing in Blue Style and conceptual photography.",
    keywords: "photography, portfolio, faisalses, blue style, aesthetic, minimal"
  }
};

export const INITIAL_CONTENT: PageContent = {
  home: {
    heroTitle: "Visual Storytelling",
    heroSubtitle: "Through the lens of FaisalSES",
    heroButtonText: "View Portfolio",
    heroImage: "https://picsum.photos/id/48/1920/1080"
  },
  about: {
    title: "About Me",
    content: "I am Faisal, a passionate photographer based in the city. My journey began with a simple film camera and a desire to freeze time. Over the years, I've developed a style that blends nostalgic tones with modern composition.\n\nI believe every photograph tells a story, and my mission is to capture the raw emotions and fleeting moments that make life beautiful.",
    profileImage: "https://picsum.photos/id/64/800/800",
    experience: "5+ Years Professional Experience\nFeatured in 'City Life Magazine'\nCanon Ambassador 2023"
  },
  contact: {
    title: "Get in Touch",
    subtitle: "Available for freelance projects and collaborations."
  }
};

export const DEFAULT_CATEGORIES = [
  'Blue Style',
  'Nostalgic',
  'Film',
  'Other'
];

export const INITIAL_PHOTOS: Photo[] = [];