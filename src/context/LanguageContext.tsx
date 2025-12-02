'use client';

import { createContext, useState, useContext, ReactNode } from 'react';
import translations from '@/data/translations.json';

type LanguageContextType = {
  language: string;
  setLanguage: (lang: string) => void;
  translations: typeof translations;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState('mn'); // Default to Mongolian

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}