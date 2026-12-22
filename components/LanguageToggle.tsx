'use client';

import React, { useEffect } from 'react';
import { Globe } from 'lucide-react';
import { Language } from '@/lib/i18n';

interface LanguageToggleProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  className?: string;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  currentLanguage,
  onLanguageChange,
  className = '',
}) => {
  useEffect(() => {
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  return (
    <div
      className={`inline-flex items-center bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-1 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm ${className}`}
      role="group"
      aria-label={currentLanguage === 'te' ? 'భాషను ఎంచుకోండి' : 'Choose language'}
    >
      <div className="flex items-center pl-2 pr-1 text-slate-500">
        <Globe className="w-4 h-4 text-brand-600" />
      </div>
      <button
        type="button"
        id="lang-toggle-en"
        onClick={() => onLanguageChange('en')}
        className={`px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200 ${
          currentLanguage === 'en'
            ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
            : 'text-slate-700 dark:text-slate-300 hover:text-brand-600'
        }`}
        aria-pressed={currentLanguage === 'en'}
      >
        English
      </button>
      <button
        type="button"
        id="lang-toggle-te"
        onClick={() => onLanguageChange('te')}
        className={`px-3 py-1.5 text-xs sm:text-sm font-bold rounded-full transition-all duration-200 font-telugu ${
          currentLanguage === 'te'
            ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
            : 'text-slate-700 dark:text-slate-300 hover:text-brand-600'
        }`}
        aria-pressed={currentLanguage === 'te'}
      >
        తెలుగు
      </button>
    </div>
  );
};
