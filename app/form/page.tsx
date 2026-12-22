'use client';

import React, { useState, useEffect, useTransition, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Shield,
  ArrowLeft,
  ArrowRight,
  MapPin,
  Briefcase,
  Wallet,
  GraduationCap,
  Sprout,
  Hammer,
  BookOpen,
  UserX,
  Store,
  Building,
  Home,
  CheckCircle2,
  Sparkles,
  Loader2
} from 'lucide-react';
import { LanguageToggle } from '@/components/LanguageToggle';
import { ProgressBar } from '@/components/ProgressBar';
import { AudioHelper } from '@/components/AudioHelper';
import { DISTRICTS } from '@/lib/districts';
import { Language, I18N } from '@/lib/i18n';
import { UserProfile } from '@/lib/matcher';

function FormWizardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  // Language state
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    const urlLang = searchParams?.get('lang') as Language;
    if (urlLang === 'en' || urlLang === 'te') {
      setLanguage(urlLang);
      localStorage.setItem('prajala_lang', urlLang);
    } else {
      const savedLang = localStorage.getItem('prajala_lang') as Language;
      if (savedLang === 'en' || savedLang === 'te') {
        setLanguage(savedLang);
      }
    }
  }, [searchParams]);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('prajala_lang', lang);
  };

  const t = I18N[language];
  const isTelugu = language === 'te';

  // Form State
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;

  const [selectedDistrict, setSelectedDistrict] = useState<string>('ts-karimnagar');
  const [selectedState, setSelectedState] = useState<'Telangana' | 'Andhra Pradesh'>('Telangana');
  const [occupation, setOccupation] = useState<string>('farmer');
  const [incomeBracket, setIncomeBracket] = useState<'<10k' | '10k-25k' | '25k-50k' | '>50k'>('<10k');
  const [age, setAge] = useState<number>(45);
  const [specialCategory, setSpecialCategory] = useState<string>('none');
  const [education, setEducation] = useState<string>('school');

  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState(t.calculatingResults);

  // Update selected state when district changes
  const handleDistrictChange = (districtId: string) => {
    setSelectedDistrict(districtId);
    const dist = DISTRICTS.find((d) => d.id === districtId);
    if (dist) {
      setSelectedState(dist.state);
    }
  };

  // Step 1: District Filter
  const [districtSearch, setDistrictSearch] = useState('');
  const filteredDistricts = DISTRICTS.filter(
    (d) =>
      d.name_en.toLowerCase().includes(districtSearch.toLowerCase()) ||
      d.name_te.includes(districtSearch)
  );

  // Step navigation
  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
  };

  // Submit and call API
  const handleSubmit = async () => {
    setIsLoading(true);
    setLoadingMessage(t.calculatingResults);

    const profile: UserProfile = {
      districtId: selectedDistrict,
      state: selectedState,
      occupation,
      incomeBracket,
      age: Number(age) || 30,
      specialCategory,
      education,
      language,
    };

    try {
      const res = await fetch('/api/match', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });

      const data = await res.json();
      if (!res.ok || !data.success || !Array.isArray(data.schemes)) {
        throw new Error('Matching service returned an invalid response');
      }

      // Store results in sessionStorage for seamless results view
      sessionStorage.setItem('prajala_results', JSON.stringify(data));
      sessionStorage.setItem('prajala_profile', JSON.stringify(profile));

      startTransition(() => {
        router.push(`/results?lang=${language}`);
      });
    } catch {
      console.error('Matching service unavailable; using local matching.');
      sessionStorage.removeItem('prajala_results');
      sessionStorage.setItem('prajala_profile', JSON.stringify(profile));
      router.push(`/results?lang=${language}`);
    }
  };

  // Audio helper prompt text per step
  const getStepAudioText = () => {
    switch (currentStep) {
      case 1:
        return `${t.step1Title} ${t.step1Subtitle}`;
      case 2:
        return `${t.step2Title} ${t.step2Subtitle}`;
      case 3:
        return `${t.step3Title} ${t.step3Subtitle}`;
      case 4:
        return `${t.step4Title} ${t.step4Subtitle}`;
      case 5:
        return `${t.step5Title} ${t.step5Subtitle}`;
      case 6:
        return `${t.step6Title} ${t.step6Subtitle}`;
      default:
        return t.appName;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      {/* Top Bar */}
      <header className="w-full max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-3 border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-30">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-slate-700 hover:text-brand-600 transition-colors"
          aria-label={t.backButton}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.backButton}</span>
        </button>

        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-brand-600" />
          <span className="font-extrabold text-slate-900 text-sm hidden sm:inline">
            {t.appName}
          </span>
        </div>

        <LanguageToggle
          currentLanguage={language}
          onLanguageChange={handleLanguageChange}
        />
      </header>

      {/* Main Wizard Container */}
      <main className="w-full max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex-1">
        {/* Progress Bar */}
        <ProgressBar
          currentStep={currentStep}
          totalSteps={totalSteps}
          language={language}
        />

        {/* Audio Assistance and Step Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
              {currentStep === 1 && t.step1Title}
              {currentStep === 2 && t.step2Title}
              {currentStep === 3 && t.step3Title}
              {currentStep === 4 && t.step4Title}
              {currentStep === 5 && t.step5Title}
              {currentStep === 6 && t.step6Title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              {currentStep === 1 && t.step1Subtitle}
              {currentStep === 2 && t.step2Subtitle}
              {currentStep === 3 && t.step3Subtitle}
              {currentStep === 4 && t.step4Subtitle}
              {currentStep === 5 && t.step5Subtitle}
              {currentStep === 6 && t.step6Subtitle}
            </p>
          </div>
          <div className="shrink-0">
            <AudioHelper textToSpeak={getStepAudioText()} language={language} />
          </div>
        </div>

        {/* ================= STEP 1: DISTRICT ================= */}
        {currentStep === 1 && (
          <div className="space-y-4 animate-fadeIn">
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder={t.searchDistrict}
                aria-label={t.searchDistrict}
                value={districtSearch}
                onChange={(e) => setDistrictSearch(e.target.value)}
                className="w-full p-4 pl-11 rounded-2xl border-2 border-slate-200 bg-white text-slate-900 font-semibold focus:border-brand-500 shadow-sm"
              />
              <MapPin className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            </div>

            {/* Quick State Pills */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const firstTs = DISTRICTS.find((d) => d.state === 'Telangana');
                  if (firstTs) handleDistrictChange(firstTs.id);
                }}
                aria-pressed={selectedState === 'Telangana'}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedState === 'Telangana'
                    ? 'bg-brand-600 text-white shadow'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {t.telangana} (33)
              </button>
              <button
                type="button"
                onClick={() => {
                  const firstAp = DISTRICTS.find((d) => d.state === 'Andhra Pradesh');
                  if (firstAp) handleDistrictChange(firstAp.id);
                }}
                aria-pressed={selectedState === 'Andhra Pradesh'}
                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                  selectedState === 'Andhra Pradesh'
                    ? 'bg-brand-600 text-white shadow'
                    : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                }`}
              >
                {t.andhraPradesh} (26)
              </button>
            </div>

            {/* District Grid / Dropdown List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[360px] overflow-y-auto pr-1">
              {filteredDistricts.map((dist) => {
                const isSelected = selectedDistrict === dist.id;
                return (
                  <button
                    key={dist.id}
                    type="button"
                    onClick={() => handleDistrictChange(dist.id)}
                    aria-pressed={isSelected}
                    className={`p-3.5 rounded-xl border-2 text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'border-brand-600 bg-brand-50/80 text-brand-950 shadow-md shadow-brand-600/10'
                        : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <div>
                      <p className="font-bold text-sm sm:text-base leading-tight">
                        {isTelugu ? dist.name_te : dist.name_en}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {dist.state} • {isTelugu ? dist.name_en : dist.name_te}
                      </p>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= STEP 2: OCCUPATION ================= */}
        {currentStep === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-fadeIn">
            {[
              { id: 'farmer', title: t.farmer, icon: Sprout, color: 'text-emerald-600' },
              { id: 'daily_wage', title: t.dailyWage, icon: Hammer, color: 'text-amber-600' },
              { id: 'student', title: t.student, icon: BookOpen, color: 'text-sky-600' },
              { id: 'unemployed', title: t.unemployed, icon: UserX, color: 'text-rose-600' },
              { id: 'small_business', title: t.smallBusiness, icon: Store, color: 'text-indigo-600' },
              { id: 'gov_employee', title: t.govEmployee, icon: Building, color: 'text-slate-600' },
              { id: 'homemaker', title: t.homemaker, icon: Home, color: 'text-fuchsia-600' },
              { id: 'other', title: t.otherOccupation, icon: Briefcase, color: 'text-teal-600' },
            ].map((item) => {
              const isSelected = occupation === item.id;
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setOccupation(item.id)}
                  aria-pressed={isSelected}
                  className={`p-4 rounded-2xl border-2 text-left flex items-start gap-3.5 transition-all ${
                    isSelected
                      ? 'border-brand-600 bg-brand-50/90 text-brand-950 shadow-md shadow-brand-600/10 scale-[1.01]'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div
                    className={`p-2.5 rounded-xl ${
                      isSelected ? 'bg-brand-600 text-white' : 'bg-slate-100 ' + item.color
                    } shrink-0`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-sm sm:text-base leading-snug">
                      {item.title}
                    </p>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* ================= STEP 3: INCOME ================= */}
        {currentStep === 3 && (
          <div className="space-y-3 animate-fadeIn">
            {[
              { id: '<10k', title: t.incomeBelow10k, highlight: 'Priority Welfare & Maximum Subsidies' },
              { id: '10k-25k', title: t.income10kTo25k, highlight: 'Eligible for Housing, Pensions & Health' },
              { id: '25k-50k', title: t.income25kTo50k, highlight: 'Eligible for Health Insurance & Agriculture Aid' },
              { id: '>50k', title: t.incomeAbove50k, highlight: 'Eligible for Universal Agriculture & Girl Child Savings' },
            ].map((item) => {
              const isSelected = incomeBracket === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIncomeBracket(item.id as UserProfile['incomeBracket'])}
                  aria-pressed={isSelected}
                  className={`w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? 'border-brand-600 bg-brand-50/90 text-brand-950 shadow-md shadow-brand-600/10'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`p-2.5 rounded-xl ${
                        isSelected ? 'bg-brand-600 text-white' : 'bg-slate-100 text-emerald-600'
                      }`}
                    >
                      <Wallet className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm sm:text-base">{item.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.highlight}</p>
                    </div>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* ================= STEP 4: AGE ================= */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-white p-6 rounded-2xl border-2 border-slate-200 shadow-sm">
              <label
                htmlFor="age-input"
                className="block text-sm font-bold text-slate-700 mb-2"
              >
                {t.agePlaceholder}
              </label>
              <div className="flex items-center gap-3">
                <input
                  id="age-input"
                  type="number"
                  min={0}
                  max={120}
                  required
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-32 p-4 text-3xl font-black text-center text-slate-900 bg-slate-50 rounded-2xl border-2 border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/20"
                />
                <span className="text-lg font-bold text-slate-600">
                  {isTelugu ? 'సంవత్సరాలు (Years)' : 'Years old'}
                </span>
              </div>
            </div>

            {/* Quick Pick Buttons */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                {t.ageQuickPick}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { label: isTelugu ? '18 ఏళ్లు (విద్యార్థి)' : '18 yrs (Student)', val: 18 },
                  { label: isTelugu ? '25 ఏళ్లు (వివాహం)' : '25 yrs (Marriage)', val: 25 },
                  { label: isTelugu ? '45 ఏళ్లు (చేయూత)' : '45 yrs (Cheyutha)', val: 45 },
                  { label: isTelugu ? '60+ ఏళ్లు (పింఛను)' : '60+ yrs (Senior)', val: 62 },
                ].map((item) => (
                  <button
                    key={item.val}
                    type="button"
                    onClick={() => setAge(item.val)}
                    aria-pressed={age === item.val}
                    className={`p-3 rounded-xl border-2 font-bold text-xs sm:text-sm transition-all ${
                      age === item.val
                        ? 'border-brand-600 bg-brand-50 text-brand-950 shadow-sm'
                        : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 5: SPECIAL CATEGORY ================= */}
        {currentStep === 5 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-fadeIn">
            {[
              { id: 'none', title: t.catNone },
              { id: 'widow', title: t.catWidow },
              { id: 'senior_citizen', title: t.catSenior },
              { id: 'disabled', title: t.catDisabled },
              { id: 'sc_st', title: t.catScSt },
              { id: 'minority', title: t.catMinority },
              { id: 'single_woman', title: t.catSingleWoman },
            ].map((item) => {
              const isSelected = specialCategory === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSpecialCategory(item.id)}
                  aria-pressed={isSelected}
                  className={`p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? 'border-brand-600 bg-brand-50/90 text-brand-950 shadow-md shadow-brand-600/10 scale-[1.01]'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <p className="font-bold text-sm sm:text-base leading-snug">
                    {item.title}
                  </p>
                  {isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 ml-2" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* ================= STEP 6: EDUCATION ================= */}
        {currentStep === 6 && (
          <div className="space-y-3 animate-fadeIn">
            {[
              { id: 'none', title: t.eduNone },
              { id: 'school', title: t.eduSchool },
              { id: 'intermediate', title: t.eduInter },
              { id: 'degree', title: t.eduDegree },
            ].map((item) => {
              const isSelected = education === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEducation(item.id)}
                  aria-pressed={isSelected}
                  className={`w-full p-4 rounded-2xl border-2 text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? 'border-brand-600 bg-brand-50/90 text-brand-950 shadow-md shadow-brand-600/10'
                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`p-2.5 rounded-xl ${
                        isSelected ? 'bg-brand-600 text-white' : 'bg-slate-100 text-sky-600'
                      }`}
                    >
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <p className="font-bold text-sm sm:text-base">{item.title}</p>
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* Navigation Action Buttons */}
        <div className="mt-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="px-5 py-3.5 rounded-xl border-2 border-slate-200 bg-white text-slate-700 font-bold text-sm sm:text-base hover:bg-slate-100 active:scale-95 transition-all"
          >
            {t.backButton}
          </button>

          <button
            type="button"
            id="wizard-next-submit-btn"
            onClick={handleNext}
            disabled={isLoading}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-amber-600 text-white font-extrabold text-sm sm:text-base shadow-lg shadow-brand-600/30 hover:shadow-xl hover:shadow-brand-600/40 active:scale-95 transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{t.calculatingResults}</span>
              </>
            ) : currentStep === totalSteps ? (
              <>
                <span>{t.submitButton}</span>
                <Sparkles className="w-5 h-5" />
              </>
            ) : (
              <>
                <span>{t.nextButton}</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </main>

      {/* Loading Modal Overlay */}
      {isLoading && (
        <div
          className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          role="status"
          aria-live="polite"
          aria-busy="true"
        >
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl border border-slate-100 animate-fadeIn space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-brand-100 text-brand-600 flex items-center justify-center mx-auto shadow-inner">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <h3 className="text-lg font-black text-slate-900">
              {loadingMessage}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {isTelugu
                ? 'మీ ప్రొఫైల్‌కు సరిపోయే ప్రభుత్వ పథకాలు మరియు ఆర్థిక ప్రయోజనాలను సిద్ధం చేస్తున్నాము...'
                : 'Finding possible scheme matches in English & Telugu...'}
            </p>
          </div>
        </div>
      )}

      {/* Subtle Footer */}
      <footer className="w-full max-w-3xl mx-auto px-4 py-4 text-center text-xs text-slate-400 font-medium">
        {t.appName} • {isTelugu ? 'ఆత్మగౌరవంతో సంక్షేమ హక్కుల నావిగేటర్' : 'Dignity-First Civic Welfare Navigator'}
      </footer>
    </div>
  );
}

export default function FormWizardPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50"><Loader2 className="w-8 h-8 animate-spin text-brand-600" /></div>}>
      <FormWizardContent />
    </Suspense>
  );
}
