export interface Photo {
  id: string;
  url: string;
  title: string;
  category: string;
  description?: string;
  date: string;
}

export interface SiteConfig {
  siteName: string;
  tagline: string;
  footerText: string;
  primaryColor: string; // Hex code
  darkMode: boolean;
  socialLinks: {
    instagram: string;
    twitter: string;
    linkedin: string;
    email: string;
  };
  seo: {
    metaDescription: string;
    keywords: string;
  };
}

export interface PageContent {
  home: {
    heroTitle: string;
    heroSubtitle: string;
    heroButtonText: string;
    heroImage: string;
  };
  about: {
    title: string;
    content: string; // Markdown or plain text
    profileImage: string;
    experience: string;
  };
  contact: {
    title: string;
    subtitle: string;
  };
}

export interface AppState {
  config: SiteConfig;
  content: PageContent;
  photos: Photo[];
  isAuthenticated: boolean;
}

export interface AppContextType extends AppState {
  login: (password: string) => boolean;
  logout: () => void;
  updateConfig: (newConfig: Partial<SiteConfig>) => void;
  updateContent: (page: keyof PageContent, newContent: Partial<PageContent[keyof PageContent]>) => void;
  addPhoto: (photo: Photo) => void;
  deletePhoto: (id: string) => void;
  updatePhoto: (id: string, updates: Partial<Photo>) => void;
  resetToDefaults: () => void;
}