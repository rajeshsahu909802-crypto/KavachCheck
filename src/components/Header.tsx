import { ShieldCheck, Lock, Globe, ChevronDown } from 'lucide-react';
import { LANGUAGES, getTranslation } from '../data/translations.js';
import type { LanguageId } from './types';

interface HeaderProps {
  language: LanguageId;
  onLanguageChange: (lang: LanguageId) => void;
}

export function Header({ language, onLanguageChange }: HeaderProps) {
  const t = getTranslation(language);
  const primaryLanguages = LANGUAGES.filter((l) => l.group === 'primary');
  const scheduledLanguages = LANGUAGES.filter((l) => l.group === 'scheduled');

  return (
    <div className="w-full">
      {/* Top On-Device Privacy & Synthetic Data Banner (non-sticky for mobile breathing room) */}
      <div className="w-full bg-[#92400E] text-white border-b border-amber-950/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-center gap-2 text-center text-xs sm:text-[13px] font-medium leading-snug tracking-[0.01em]">
          <Lock className="w-3.5 h-3.5 shrink-0 text-amber-200" aria-hidden="true" />
          <span>{t.privacyBanner}</span>
        </div>
      </div>

      {/* Deep Navy Architectural Header & Hero Band */}
      <header className="w-full hero-grid-bg text-white border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Top navigation row: Brand wordmark + Accessible 22+ Language Select */}
          <div className="py-4 flex items-center justify-between gap-3 border-b border-white/10">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-teal-300" aria-hidden="true" />
              </div>
              <span className="text-lg sm:text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0">
                {t.brandName}
              </span>
            </div>

            <div className="relative shrink-0">
              <label htmlFor="language-select" className="sr-only">
                Select language
              </label>
              <Globe
                className="pointer-events-none w-4 h-4 text-teal-300 absolute start-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <select
                id="language-select"
                value={language}
                onChange={(e) => onLanguageChange(e.target.value as LanguageId)}
                className="appearance-none min-h-[42px] ps-9 pe-9 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold max-w-[185px] sm:max-w-[245px] truncate cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
              >
                <optgroup label="Quick Access" className="text-[#0F2438] bg-white">
                  {primaryLanguages.map((lang) => (
                    <option key={lang.id} value={lang.id} className="text-[#0F2438] bg-white">
                      {lang.nativeLabel}
                    </option>
                  ))}
                </optgroup>
                <optgroup
                  label="Indian Scheduled Languages (22)"
                  className="text-[#0F2438] bg-white"
                >
                  {scheduledLanguages.map((lang) => (
                    <option key={lang.id} value={lang.id} className="text-[#0F2438] bg-white">
                      {lang.nativeLabel}
                    </option>
                  ))}
                </optgroup>
              </select>
              <ChevronDown
                className="pointer-events-none w-4 h-4 text-slate-300 absolute end-2.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Balanced Hero Split */}
          <div className="py-7 sm:py-9 lg:py-11 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 lg:gap-12">
            <div className="max-w-2xl">
              {t.brandSub && (
                <p className="text-xs sm:text-[13px] font-medium text-teal-300 mb-2.5 tracking-[0.01em]">
                  {t.brandSub}
                </p>
              )}
              <h1 className="text-2xl sm:text-3xl lg:text-[38px] font-bold tracking-tight leading-[1.15] text-white mb-3">
                {t.heroTitle}
              </h1>
              <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed max-w-xl">
                {t.heroSubtitle}
              </p>
            </div>

            {/* Subtle institutional proof strip on desktop */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-5 lg:pt-0 lg:pb-1 border-t lg:border-t-0 lg:border-l border-white/15 lg:pl-8 shrink-0">
              {t.heroStats.map((stat, idx) => (
                <div key={idx} className="min-w-[78px]">
                  <div className="text-xl sm:text-2xl font-bold text-white font-mono tabular-nums leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-[11px] sm:text-xs text-slate-300 leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
