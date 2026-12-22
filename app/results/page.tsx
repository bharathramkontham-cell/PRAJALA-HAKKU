'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Shield,
  RotateCcw,
  Sparkles,
  Filter,
  Building2,
  AlertCircle,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { LanguageToggle } from '@/components/LanguageToggle';
import { SchemeCard } from '@/components/SchemeCard';
import { ImpactBanner } from '@/components/ImpactBanner';
import { MatchedScheme, UserProfile, matchSchemes, calculateTotalImpact } from '@/lib/matcher';
import { Language, I18N } from '@/lib/i18n';

function ResultsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [language, setLanguage] = useState<Language>('en');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [schemes, setSchemes] = useState<MatchedScheme[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [isAiEnriched, setIsAiEnriched] = useState(false);

  // Initialize data from session / storage
  useEffect(() => {
    // 1. Language determination
    const urlLang = searchParams?.get('lang') as Language;
    let initialLang: Language = 'en';
    if (urlLang === 'en' || urlLang === 'te') {
      initialLang = urlLang;
    } else {
      const savedLang = localStorage.getItem('prajala_lang') as Language;
      if (savedLang === 'en' || savedLang === 'te') {
        initialLang = savedLang;
      }
    }
    setLanguage(initialLang);

    // 2. Load stored profile & API results
    const storedProfileStr = sessionStorage.getItem('prajala_profile');
    const storedResultsStr = sessionStorage.getItem('prajala_results');

    let loadedProfile: UserProfile | null = null;
    if (storedProfileStr) {
      try {
        loadedProfile = JSON.parse(storedProfileStr);
        setProfile(loadedProfile);
      } catch (e) {
        console.error('Failed to parse profile', e);
      }
    }

    let hasStoredResults = false;
    if (storedResultsStr) {
      try {
        const parsed = JSON.parse(storedResultsStr);
        if (Array.isArray(parsed.schemes)) {
          setSchemes(parsed.schemes);
          setIsAiEnriched(Boolean(parsed.isAiEnriched));
          hasStoredResults = true;
        }
      } catch (e) {
        console.error('Failed to parse results', e);
      }
    }

    if (!hasStoredResults && loadedProfile) {
      // Re-run local match if no cached API results
      const fallbackMatches = matchSchemes({ ...loadedProfile, language: initialLang });
      setSchemes(fallbackMatches);
    } else if (!hasStoredResults) {
      // Default sample profile for live demo preview if visited directly
      const defaultProfile: UserProfile = {
        districtId: 'ts-karimnagar',
        state: 'Telangana',
        occupation: 'farmer',
        incomeBracket: '<10k',
        age: 45,
        specialCategory: 'none',
        education: 'school',
        language: initialLang,
      };
      setProfile(defaultProfile);
      const defaultMatches = matchSchemes(defaultProfile);
      setSchemes(defaultMatches);
    }

    // 3. Trigger celebratory confetti for positive entitlement discovery
    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f97316', '#059669', '#3b82f6', '#eab308'],
      });
    } catch (e) {
      // ignore in environments without canvas
    }
  }, [searchParams]);

  // Handle Dynamic Language Toggle on Results Screen
  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    localStorage.setItem('prajala_lang', newLang);

    // Re-evaluate localized scheme titles and benefits
    if (profile) {
      const updatedProfile = { ...profile, language: newLang };
      setProfile(updatedProfile);
      const recomputed = matchSchemes(updatedProfile);
      setSchemes(recomputed);
    }
  };

  const t = I18N[language];
  const isTelugu = language === 'te';

  // Calculate dynamic impact total
  const { total, formatted } = calculateTotalImpact(schemes);

  // Filter schemes by category tab
  const filteredSchemes =
    activeCategory === 'all'
      ? schemes
      : schemes.filter((s) => s.category === activeCategory);

  // Actions
  const handleStartOver = () => {
    sessionStorage.removeItem('prajala_results');
    sessionStorage.removeItem('prajala_profile');
    router.push(`/form?lang=${language}`);
  };

  const handleShare = async () => {
    const summaryText = `*Prajala Hakku (ప్రజల హక్కు)*\n${t.totalImpactTitle}: ${formatted}\n${t.matchedSchemesCount}: ${schemes.length} schemes.\nCheck your government welfare entitlements now!`;
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
      summaryText
    )}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: t.appName,
          text: summaryText,
          url: window.location.href,
        });
        return;
      } catch (err) {
        // fallback
      }
    }

    window.open(whatsappUrl, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  const categories = [
    { id: 'all', label: isTelugu ? 'అన్ని పథకాలు' : 'All Schemes' },
    { id: 'agriculture', label: isTelugu ? 'వ్యవసాయం' : 'Agriculture' },
    { id: 'healthcare', label: isTelugu ? 'ఆరోగ్యం' : 'Healthcare' },
    { id: 'social_security', label: isTelugu ? 'పింఛన్లు' : 'Pensions' },
    { id: 'housing', label: isTelugu ? 'గృహ నిర్మాణం' : 'Housing' },
    { id: 'women_empowerment', label: isTelugu ? 'మహిళలు' : 'Women' },
    { id: 'education', label: isTelugu ? 'విద్య' : 'Education' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* Top Bar */}
      <header className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3 border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-30 no-print">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-600/20">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-black text-slate-900 leading-none">
              {t.appName}
            </h1>
            <p className="text-xs font-semibold text-brand-700 font-telugu">
              {isTelugu ? 'ఫలితాల నివేదిక' : 'Entitlement Results'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle
            currentLanguage={language}
            onLanguageChange={handleLanguageChange}
          />
          <button
            type="button"
            id="results-start-over-btn"
            onClick={handleStartOver}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-all active:scale-95"
            title={t.startOverButton}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.startOverButton}</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex-1">
        {/* Results Title Banner */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-brand-600 font-bold text-xs uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4" />
            <span>
              {isTelugu ? 'సంభావ్య పథకాల సరిపోలికలు' : 'Potential Scheme Matches'}
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            {t.resultsTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
            {t.resultsSubtitle}
          </p>
        </div>

        {/* Measurable Impact Banner */}
        <ImpactBanner
          totalEstimatedValue={total}
          formattedTotalValue={formatted}
          matchedCount={schemes.length}
          language={language}
          onShare={handleShare}
          onPrint={handlePrint}
          onStartOver={handleStartOver}
        />

        {/* Category Filters */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none no-print"
          role="group"
          aria-label={isTelugu ? 'పథకాల వర్గాల వారీగా వడపోత' : 'Filter schemes by category'}
        >
          <div className="flex items-center pl-1 pr-2 text-slate-400">
            <Filter className="w-4 h-4" />
          </div>
          {categories.map((cat) => {
            const count =
              cat.id === 'all'
                ? schemes.length
                : schemes.filter((s) => s.category === cat.id).length;
            if (count === 0 && cat.id !== 'all') return null;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                aria-pressed={activeCategory === cat.id}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-md'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Scheme Cards Stack */}
        {filteredSchemes.length > 0 ? (
          <div className="space-y-4">
            {filteredSchemes.map((scheme, index) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                language={language}
                rank={index + 1}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-8 text-center border-2 border-dashed border-slate-200">
            <AlertCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">
              {isTelugu ? 'ఎలాంటి పథకాలు సరిపోలలేదు' : 'No schemes match this category filter'}
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              {isTelugu ? 'దయచేసి అన్ని పథకాల ట్యాబ్‌ను చూడండి.' : 'Please select "All Schemes" tab above.'}
            </p>
          </div>
        )}

        {/* Local Office / MeeSeva Help Desk Banner */}
        <div className="mt-10 p-6 rounded-3xl bg-indigo-900 text-white border border-indigo-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-2xl bg-indigo-800/80 text-amber-300 shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold">
                {isTelugu ? 'దరఖాస్తు చేసుకోవడానికి ఎక్కడికి వెళ్లాలి?' : 'Need Help Applying in Person?'}
              </h3>
              <p className="text-xs sm:text-sm text-indigo-200 mt-1 leading-relaxed max-w-xl">
                {isTelugu
                  ? 'మీకు సమీపంలోని మీసేవ (MeeSeva) కేంద్రం, గ్రామ/వార్డు సచివాలయం లేదా తహశీల్దార్/మండల కార్యాలయానికి మీ ఆధార్ కార్డు మరియు రేషన్ కార్డుతో వెళ్లండి.'
                  : 'Visit your nearest MeeSeva Center, Grama/Ward Sachivalayam, or Mandal Revenue Office (MRO) with your Aadhaar and Ration Card.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm shadow-md transition-all active:scale-95 shrink-0"
          >
            {isTelugu ? 'పత్రాల జాబితాను ప్రింట్ చేయండి' : 'Print Document Checklist'}
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-4xl mx-auto px-4 py-6 text-center text-xs text-slate-500 font-medium no-print">
        <p>
          {isTelugu
            ? 'ప్రజల హక్కు — ప్రజలకు మేలు చేసే పారదర్శక సాంకేతికత.'
            : 'Prajala Hakku — Civic Tech Empowering Underserved Communities.'}
        </p>
      </footer>
    </div>
  );
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50"><Loader2 className="w-8 h-8 animate-spin text-brand-600" /></div>}>
      <ResultsContent />
    </Suspense>
  );
}
