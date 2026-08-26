'use client';

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Language, I18N } from '@/backend/utils/i18n';

interface AudioHelperProps {
  textToSpeak: string;
  language: Language;
  className?: string;
}

export const AudioHelper: React.FC<AudioHelperProps> = ({
  textToSpeak,
  language,
  className = '',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [supported, setSupported] = useState(false);
  const t = I18N[language];

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSupported(true);
    }
  }, []);

  const handleToggleAudio = () => {
    if (!supported) return;

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    window.speechSynthesis.cancel(); // Stop any previous speech
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.lang = language === 'te' ? 'te-IN' : 'en-IN';
    utterance.rate = 0.9; // Slightly slower for clear comprehension

    utterance.onend = () => {
      setIsPlaying(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
    };

    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={handleToggleAudio}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border ${
        isPlaying
          ? 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-200 animate-pulse'
          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700'
      } ${className}`}
      title={isPlaying ? t.stopVoice : t.voiceGuide}
      aria-label={isPlaying ? t.stopVoice : t.voiceGuide}
    >
      {isPlaying ? (
        <>
          <VolumeX className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400" />
          <span>{t.stopVoice}</span>
        </>
      ) : (
        <>
          <Volume2 className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
          <span>{t.voiceGuide}</span>
        </>
      )}
    </button>
  );
};
