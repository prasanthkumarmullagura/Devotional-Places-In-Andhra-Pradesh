import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Language, TempleText } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  getTranslation: (textObject: { [key in Language]?: TempleText }) => TempleText;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// A default empty object for robustness, though based on current data, it should not be needed.
const defaultTempleText: TempleText = {
    name: '',
    description: '',
    famousFor: '',
    sevas: [],
    darshan: [],
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(Language.EN);
  
  const getTranslation = (textObject: { [key in Language]?: TempleText }): TempleText => {
    // Fallback to English if the selected language is not available.
    // Fallback to a default empty object if English is also not available.
    return textObject?.[language] || textObject?.[Language.EN] || defaultTempleText;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, getTranslation }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
