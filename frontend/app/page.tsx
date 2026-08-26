'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  Shield,
  ArrowRight,
  Users,
  Sprout,
  HeartPulse,
  Zap
} from 'lucide-react';
import { LanguageToggle } from '@/frontend/components/ui/LanguageToggle';
import { Language, I18N } from '@/backend/utils/i18n';

export default function LandingPage() {
  const router = useRouter();
  const [language, setLanguage] = useState<Language>('en');

  // Load language preference if stored
  useEffect(() => {
    const savedLang = localStorage.getItem('prajala_lang') as Language;
    if (savedLang === 'en' || savedLang === 'te') {
      setLanguage(savedLang);
    }
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('prajala_lang', lang);
  };

  const t = I18N[language];
  const isTelugu = language === 'te';

  const handleStart = () => {
    localStorage.setItem('prajala_lang', language);
    router.push(`/form?lang=${language}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-brand-50/20 to-slate-100 flex flex-col justify-between">
      {/* Top Navigation Bar */}
      <header className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-brand-600 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-brand-600/30">
            <Shield className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black text-slate-900 leading-none tracking-tight">
              {t.appName}
            </h1>
            <p className="text-xs font-semibold text-brand-700 dark:text-brand-600 mt-0.5 font-telugu">
              {isTelugu ? 'ప్రభుత్వ సంక్షేమ పథకాల వేదిక' : 'ప్రజల హక్కు • Welfare Navigator'}
            </p>
          </div>
        </div>

        <LanguageToggle
          currentLanguage={language}
          onLanguageChange={handleLanguageChange}
        />
      </header>

      {/* Hero Section */}
      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-12 flex flex-col items-center text-center">
        {/* State Tag Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-100/80 border border-brand-300 text-brand-900 text-xs sm:text-sm font-bold mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-brand-600 animate-ping" />
          <span>
            {isTelugu
              ? 'తెలంగాణ & ఆంధ్రప్రదేశ్ పౌరుల కొరకు'
              : 'Dedicated to Citizens of Telangana & Andhra Pradesh'}
          </span>
        </div>

        {/* Main Headline */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight max-w-3xl">
          {t.tagline}
        </h2>

        {/* Subtitle */}
        <p className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl font-normal leading-relaxed">
          {t.taglineSecondary}
        </p>

        {/* CTA Button */}
        <div className="mt-8 sm:mt-10 w-full sm:w-auto flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            id="start-navigator-btn"
            onClick={handleStart}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 sm:py-5 rounded-2xl bg-gradient-to-r from-brand-600 via-brand-500 to-amber-600 text-white font-extrabold text-lg sm:text-xl shadow-xl shadow-brand-600/30 hover:shadow-2xl hover:shadow-brand-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            <span>{t.startButton}</span>
            <ArrowRight className="w-6 h-6 stroke-[2.5] animate-bounce-x" />
          </button>
        </div>

        <p className="mt-3 text-xs sm:text-sm text-slate-500 font-medium">
          ⚡ {isTelugu ? 'లాగిన్ అవసరం లేదు • కేవలం 60 సెకన్లలో' : 'No Login Required • Complete in under 60 seconds'}
        </p>

        {/* Quick Highlights / Stats Grid */}
        <div className="mt-12 w-full grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-left">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="p-2 w-fit rounded-xl bg-emerald-100 text-emerald-700 mb-2">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-slate-900">₹10K+</p>
              <p className="text-xs text-slate-600 font-medium">{isTelugu ? 'రైతు పెట్టుబడి సాయం' : 'Farmer Aid / Acre'}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="p-2 w-fit rounded-xl bg-indigo-100 text-indigo-700 mb-2">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-slate-900">₹3,000</p>
              <p className="text-xs text-slate-600 font-medium">{isTelugu ? 'నెలసరి ఆసరా పింఛను' : 'Monthly Pensions'}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="p-2 w-fit rounded-xl bg-rose-100 text-rose-700 mb-2">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-slate-900">₹10 Lakh</p>
              <p className="text-xs text-slate-600 font-medium">{isTelugu ? 'ఆరోగ్యశ్రీ ఉచిత చికిత్స' : 'Cashless Healthcare'}</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="p-2 w-fit rounded-xl bg-amber-100 text-amber-700 mb-2">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-black text-slate-900">100%</p>
              <p className="text-xs text-slate-600 font-medium">{isTelugu ? 'ఉచిత సమాచారం' : 'Guaranteed Entitlement'}</p>
            </div>
          </div>
        </div>

        {/* 3 Core Value Pillars */}
        <div className="mt-12 w-full grid grid-cols-1 md:grid-cols-3 gap-5 text-left">
          <div className="p-5 rounded-2xl bg-white/80 border border-slate-200 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center font-bold mb-3">
              1
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">{t.feature1Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.feature1Desc}</p>
          </div>

          <div className="p-5 rounded-2xl bg-white/80 border border-slate-200 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold mb-3">
              2
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">{t.feature2Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.feature2Desc}</p>
          </div>

          <div className="p-5 rounded-2xl bg-white/80 border border-slate-200 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold mb-3">
              3
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-1">{t.feature3Title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{t.feature3Desc}</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-4xl mx-auto px-4 py-6 border-t border-slate-200 text-center text-xs text-slate-500 font-medium">
        <p>
          {isTelugu
            ? 'ప్రజల హక్కు (Prajala Hakku) — తెలంగాణ మరియు ఆంధ్రప్రదేశ్ పౌరుల సంక్షేమ హక్కుల వేదిక'
            : 'Prajala Hakku — Dedicated Civic Welfare & Entitlement Navigator for Telangana & Andhra Pradesh'}
        </p>
      </footer>
    </div>
  );
}
