'use client';

import React from 'react';
import { Language, I18N } from '@/lib/i18n';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  language: Language;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentStep,
  totalSteps,
  language,
}) => {
  const t = I18N[language];
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="w-full mb-6">
      <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
          <span>
            {t.stepIndicator} {currentStep} / {totalSteps}
          </span>
        </span>
        <span className="text-brand-600 dark:text-brand-400 font-bold">
          {percentage}%
        </span>
      </div>

      {/* Segmented / Smooth Progress Bar */}
      <div className="h-2.5 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden p-0.5 shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-brand-500 via-amber-500 to-emerald-500 rounded-full transition-all duration-300 ease-out shadow-sm"
          style={{ width: `${percentage}%` }}
          role="progressbar"
          aria-label={`${t.stepIndicator} ${currentStep} / ${totalSteps}`}
          aria-valuenow={currentStep}
          aria-valuemin={0}
          aria-valuemax={totalSteps}
        />
      </div>
    </div>
  );
};
