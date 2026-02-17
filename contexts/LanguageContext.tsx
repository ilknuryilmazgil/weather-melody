import React, { createContext, useContext, useState, useCallback } from 'react';
import tr from '../i18n/tr';
import en from '../i18n/en';

type Language = 'tr' | 'en';
type Translations = typeof tr;

interface LanguageContextType {
  language: Language;
  t: Translations;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'tr',
  t: tr,
  toggleLanguage: () => {},
});

const translations: Record<Language, Translations> = { tr, en };

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('tr');

  const toggleLanguage = useCallback(() => {
    setLanguage((prev) => (prev === 'tr' ? 'en' : 'tr'));
  }, []);

  return (
    <LanguageContext.Provider
      value={{ language, t: translations[language], toggleLanguage }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
