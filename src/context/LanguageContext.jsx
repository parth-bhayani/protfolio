import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../utils/translations';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [locale, setLocale] = useState(() => {
    const saved = localStorage.getItem('portfolio-locale');
    return saved || 'en';
  });

  useEffect(() => {
    localStorage.setItem('portfolio-locale', locale);
  }, [locale]);

  const t = (key) => {
    if (!translations[locale] || !translations[locale][key]) {
      return translations['en'][key] || key;
    }
    return translations[locale][key];
  };

  const toggleLanguage = () => {
    setLocale((prev) => (prev === 'en' ? 'gu' : 'en'));
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
