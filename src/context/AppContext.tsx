import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Language, Theme, View } from '../types';
import { translations } from '../translations';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  t: (key: string) => string;
  wishlist: number[];
  toggleWishlist: (id: number) => void;
  currentView: View;
  setCurrentView: (view: View) => void;
  isTrackingOpen: boolean;
  setIsTrackingOpen: (open: boolean) => void;
  trackingOrderId: string;
  setTrackingOrderId: (id: string) => void;
  isPremiumModalOpen: boolean;
  setIsPremiumModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('ar');
  const [theme, setTheme] = useState<Theme>('light');
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [currentView, setCurrentView] = useState<View>('home');
  const [isTrackingOpen, setIsTrackingOpen] = useState(false);
  const [trackingOrderId, setTrackingOrderId] = useState('');
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.body.style.setProperty('--direction', language === 'ar' ? 'rtl' : 'ltr');
    document.body.style.setProperty('--body-font', language === 'ar' ? '"Tajawal", system-ui, sans-serif' : '"Inter", system-ui, sans-serif');
    document.body.style.setProperty('--heading-font', language === 'ar' ? '"Amiri", "Playfair Display", serif' : '"Playfair Display", serif');
  }, [language]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleWishlist = (id: number) => {
    setWishlist(prev => 
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]
    );
  };

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <AppContext.Provider value={{ 
      language, 
      setLanguage, 
      theme, 
      setTheme, 
      t, 
      wishlist, 
      toggleWishlist, 
      currentView, 
      setCurrentView,
      isTrackingOpen,
      setIsTrackingOpen,
      trackingOrderId,
      setTrackingOrderId,
      isPremiumModalOpen,
      setIsPremiumModalOpen
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
