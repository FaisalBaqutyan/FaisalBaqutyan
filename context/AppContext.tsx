import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppContextType, AppState, Photo, SiteConfig, PageContent } from '../types';
import { INITIAL_CONFIG, INITIAL_CONTENT, INITIAL_PHOTOS } from '../constants';

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'faisal_ses_data_v1';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize state with lazy loading from localStorage
  const [state, setState] = useState<AppState>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    return {
      config: INITIAL_CONFIG,
      content: INITIAL_CONTENT,
      photos: INITIAL_PHOTOS,
      isAuthenticated: false
    };
  });

  // Persist to localStorage whenever specific parts of state change
  useEffect(() => {
    const { isAuthenticated, ...persistentState } = state;
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(persistentState));
    
    // Apply Dark Mode
    if (state.config.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.config, state.content, state.photos]);

  const login = (password: string) => {
    // Authentication logic updated to new password
    if (password === 'ses2000') {
      setState(prev => ({ ...prev, isAuthenticated: true }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setState(prev => ({ ...prev, isAuthenticated: false }));
  };

  const updateConfig = (newConfig: Partial<SiteConfig>) => {
    setState(prev => ({
      ...prev,
      config: { ...prev.config, ...newConfig }
    }));
  };

  const updateContent = (page: keyof PageContent, newContent: Partial<PageContent[keyof PageContent]>) => {
    setState(prev => ({
      ...prev,
      content: {
        ...prev.content,
        [page]: { ...prev.content[page], ...newContent }
      }
    }));
  };

  const addPhoto = (photo: Photo) => {
    setState(prev => ({
      ...prev,
      photos: [photo, ...prev.photos]
    }));
  };

  const deletePhoto = (id: string) => {
    setState(prev => ({
      ...prev,
      photos: prev.photos.filter(p => p.id !== id)
    }));
  };

  const updatePhoto = (id: string, updates: Partial<Photo>) => {
    setState(prev => ({
      ...prev,
      photos: prev.photos.map(p => p.id === id ? { ...p, ...updates } : p)
    }));
  };

  const resetToDefaults = () => {
    if (window.confirm("Are you sure? This will erase all changes.")) {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      window.location.reload();
    }
  };

  return (
    <AppContext.Provider value={{
      ...state,
      login,
      logout,
      updateConfig,
      updateContent,
      addPhoto,
      deletePhoto,
      updatePhoto,
      resetToDefaults
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};