'use client';

import React from 'react';
import {
  TrendingUp,
  Share2,
  Printer,
  RotateCcw
} from 'lucide-react';
import { Language, I18N } from '@/backend/utils/i18n';

interface ImpactBannerProps {
  totalEstimatedValue: number;
  formattedTotalValue: string;
  matchedCount: number;
  language: Language;
  onShare: () => void;
  onPrint: () => void;
  onStartOver: () => void;
}

export const ImpactBanner: React.FC<ImpactBannerProps> = ({
  totalEstimatedValue,
  formattedTotalValue,
  matchedCount,
  language,
  onShare,
  onPrint,
  onStartOver,
}) => {
  const t = I18N[language];
  const isTelugu = language === 'te';

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 shadow-2xl border border-slate-800 mb-8">
      {/* Background Decorative Rings */}
      <div className="absolute -right-12 -top-12 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-bold tracking-wide uppercase">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>
              {matchedCount} {t.matchedSchemesCount}
            </span>
          </div>

          <h2 className="text-sm sm:text-base font-semibold text-slate-300 uppercase tracking-wider">
            {t.totalImpactTitle}
          </h2>

          <div className="flex items-baseline gap-3">
            <span className="text-4xl sm:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-emerald-300 tracking-tight">
              {formattedTotalValue}
            </span>
            <span className="text-xs sm:text-sm text-slate-400 font-medium">
              {isTelugu ? '/ వార్షిక అంచనా' : '/ estimated per year'}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            {t.totalImpactSub}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 w-full md:w-auto shrink-0">
          <button
            type="button"
            onClick={onShare}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 backdrop-blur-md transition-all active:scale-95"
            title={t.shareTitle}
          >
            <Share2 className="w-4 h-4 text-emerald-400" />
            <span>{t.shareTitle}</span>
          </button>

          <button
            type="button"
            onClick={onPrint}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold border border-white/20 backdrop-blur-md transition-all active:scale-95"
            title={t.printTitle}
          >
            <Printer className="w-4 h-4 text-amber-400" />
            <span>{t.printTitle}</span>
          </button>

          <button
            type="button"
            onClick={onStartOver}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs sm:text-sm font-bold shadow-lg shadow-brand-600/30 transition-all active:scale-95"
            title={t.startOverButton}
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.startOverButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
