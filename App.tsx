
import React, { useState, createContext, useMemo, useCallback } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';

import { Language } from './types';
import { translations } from './data/content';

import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';
import OrderForm from './pages/OrderForm';
import FAQ from './pages/FAQ';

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
