
export type Language = 'fr' | 'en';

export interface Testimonial {
  quote: {
    fr: string;
    en: string;
  };
  author: string;
  role: {
    fr: string;
    en: string;
  };
}

export interface Service {
  title: {
    fr: string;
    en: string;
  };
  description: {
    fr: string;
    en: string;
  };
  icon: string;
}

export interface PricingTier {
  name: {
    fr: string;
    en: string;
  };
  price: string;
  features: {
    fr: string[];
    en: string[];
  };
  popular: boolean;
}

export interface FAQItem {
  question: {
    fr: string;
    en: string;
  };
  answer: {
    fr: string;
    en: string;
  };
}
