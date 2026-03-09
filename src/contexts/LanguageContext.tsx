import React, { createContext, useContext, useState, useCallback } from 'react';
import { Language, translations, languageNames, languageVoiceCodes } from '@/i18n/translations';

type TranslationStrings = typeof translations['en'];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationStrings;
  languageNames: typeof languageNames;
  voiceCode: string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const t = translations[language];
  const voiceCode = languageVoiceCodes[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, languageNames, voiceCode }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
