'use client';

import React, { useState } from 'react';
import {
  Sprout,
  HeartPulse,
  ShieldCheck,
  GraduationCap,
  Home,
  Users,
  CheckCircle2,
  Building2,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Coins,
  FileText
} from 'lucide-react';
import { MatchedScheme } from '@/lib/matcher';
import { Language, I18N } from '@/lib/i18n';
import { AudioHelper } from './AudioHelper';

interface SchemeCardProps {
  scheme: MatchedScheme;
  language: Language;
  rank?: number;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({
  scheme,
  language,
  rank = 1,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const t = I18N[language];
  const isTelugu = language === 'te';

  // Category Icon & Color Mapping
  const getCategoryConfig = (category: string) => {
    switch (category) {
      case 'agriculture':
        return {
          icon: Sprout,
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
          badgeText: isTelugu ? 'వ్యవసాయ సంక్షేమం' : 'Agriculture & Farming',
        };
      case 'healthcare':
        return {
          icon: HeartPulse,
          bg: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
          badgeText: isTelugu ? 'ఉచిత ఆరోగ్య బీమా' : 'Free Healthcare',
        };
      case 'social_security':
      case 'social_welfare':
        return {
          icon: ShieldCheck,
          bg: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800',
          badgeText: isTelugu ? 'సామాజిక భద్రతా పింఛను' : 'Social Security Pension',
        };
      case 'education':
        return {
          icon: GraduationCap,
          bg: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800',
          badgeText: isTelugu ? 'విద్య & స్కాలర్‌షిప్' : 'Education Scholarship',
        };
      case 'housing':
        return {
          icon: Home,
          bg: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
          badgeText: isTelugu ? 'గృహ నిర్మాణం / సబ్సిడీ' : 'Housing Assistance',
        };
      case 'women_empowerment':
      case 'girl_child':
        return {
          icon: Users,
          bg: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-950/50 dark:text-fuchsia-300 dark:border-fuchsia-800',
          badgeText: isTelugu ? 'మహిళా సాధికారత' : 'Women Empowerment',
        };
      default:
        return {
          icon: ShieldCheck,
          bg: 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
          badgeText: isTelugu ? 'ప్రభుత్వ పథకం' : 'Government Scheme',
        };
    }
  };

  const catConfig = getCategoryConfig(scheme.category);
  const CategoryIcon = catConfig.icon;

  const textToRead = `${scheme.name}. ${scheme.benefit}. ${t.whyYouQualify}: ${scheme.why_qualify}.`;

  return (
    <div
      className="bg-white dark:bg-slate-800/95 rounded-2xl border-2 border-slate-100 dark:border-slate-700/60 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
      id={`scheme-card-${scheme.id}`}
    >
      {/* Header Banner */}
      <div className="p-5 sm:p-6 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            {/* Rank badge */}
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-900/50 text-brand-700 dark:text-brand-300 text-xs font-bold">
              #{rank}
            </span>

            {/* Category tag */}
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${catConfig.bg}`}
            >
              <CategoryIcon className="w-3.5 h-3.5" />
              <span>{catConfig.badgeText}</span>
            </span>

            {/* State badge */}
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
              {scheme.state === 'All' ? (isTelugu ? 'జాతీయ / రాష్ట్ర' : 'All States') : scheme.state}
            </span>
          </div>

          {/* AI Enriched indicator or Audio button */}
          <div className="flex items-center gap-2">
            {scheme.is_ai_enriched && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800">
                <Sparkles className="w-3 h-3 text-amber-500" />
                {isTelugu ? 'AI సహాయంతో రూపొందించిన వివరణ' : 'AI-assisted explanation'}
              </span>
            )}
            <AudioHelper textToSpeak={textToRead} language={language} />
          </div>
        </div>

        {/* Scheme Name */}
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {scheme.name}
        </h3>
        {isTelugu && scheme.name_en !== scheme.name && (
          <p className="text-xs text-slate-500 dark:text-slate-400 font-sans mt-0.5">
            {scheme.name_en}
          </p>
        )}

        {/* Benefit Highlight Pill */}
        <div className="mt-4 p-3.5 rounded-xl bg-gradient-to-r from-emerald-50 via-teal-50 to-emerald-50/50 dark:from-emerald-950/40 dark:via-teal-950/30 dark:to-emerald-950/20 border border-emerald-200/80 dark:border-emerald-800/60 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-emerald-600 text-white shadow-sm shrink-0">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 block mb-0.5">
              {t.annualBenefitPrefix}
            </span>
            <p className="text-base sm:text-lg font-black text-emerald-900 dark:text-emerald-100 leading-snug">
              {scheme.benefit}
            </p>
          </div>
        </div>

        {/* Dignity-First "Why You Qualify" Box */}
        <div className="mt-3.5 p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-900/50">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-amber-900 dark:text-amber-300 block mb-0.5">
                {t.whyYouQualify}
              </span>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                {scheme.why_qualify}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Section: Documents & How to Apply */}
      <div className="px-5 sm:px-6 pb-5">
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700/60">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between py-2 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-brand-600 transition-colors"
            aria-expanded={isExpanded}
            aria-controls={`scheme-details-${scheme.id}`}
          >
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-500" />
              <span>{t.requiredDocuments} ({scheme.documents.length}) & {t.howToApply}</span>
            </span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            )}
          </button>

          <div
            id={`scheme-details-${scheme.id}`}
            className="mt-3 space-y-4 pt-2 animate-fadeIn"
            hidden={!isExpanded}
          >
              {/* Required Documents List */}
              <div className="bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  {t.requiredDocuments}:
                </h4>
                <ul className="space-y-2">
                  {scheme.documents.map((doc, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Where and How to Apply */}
              <div className="bg-indigo-50/60 dark:bg-indigo-950/30 p-3.5 rounded-xl border border-indigo-200/60 dark:border-indigo-900/50 flex items-start gap-3">
                <Building2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-900 dark:text-indigo-300 block mb-0.5">
                    {t.howToApply}:
                  </span>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium">
                    {scheme.apply_via}
                  </p>
                </div>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};
