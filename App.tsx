
import React, { useState, createContext, useMemo, useCallback } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';

import { Language } from './types.ts';
import { translations } from './data/content.ts';

import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import Home from './pages/Home.tsx';
import Services from './pages/Services.tsx';
import Pricing from './pages/Pricing.tsx';
import Portfolio from './pages/Portfolio.tsx';
import About from './pages/About.tsx';
import Contact from './pages/Contact.tsx';
import OrderForm from './pages/OrderForm.tsx';
import FAQ from './pages/FAQ.tsx';

interface LanguageContextType {
  language: Language;
  setLanguage: React.Dispatch<React.SetStateAction<Language>>;
  t: (key: keyof typeof translations.en) => string;
}

export const LanguageContext = createContext<LanguageContextType | null>(null);

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('fr');

  const t = useCallback((key: keyof typeof translations.en): string => {
    return translations[language][key] || translations['en'][key];
  }, [language]);
  
  const contextValue = useMemo(() => ({ language, setLanguage, t }), [language, setLanguage, t]);

  return (
    <LanguageContext.Provider value={contextValue}>
      <HashRouter>
        <div className="min-h-screen flex flex-col bg-primary font-sans">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<Services />} />
              <Route path="/tarifs" element={<Pricing />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/commander" element={<OrderForm />} />
              <Route path="/faq" element={<FAQ />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </LanguageContext.Provider>
  );
};

export default App;