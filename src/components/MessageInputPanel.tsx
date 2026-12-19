import { useState, type KeyboardEvent } from 'react';
import {
  SearchCheck,
  RotateCcw,
  Shield,
  AlertCircle,
  ClipboardPaste,
  Check,
  ShieldAlert,
  AlertTriangle,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import { SYNTHETIC_SAMPLES } from '../data/samples.js';
import { getTranslation } from '../data/translations.js';
import type { HistoryItem, LanguageId, SyntheticSample, VerdictId } from './types';

interface MessageInputPanelProps {
  language: LanguageId;
  message: string;
  activeSampleId: string | null;
  emptyWarning: boolean;
  history: HistoryItem[];
  onMessageChange: (val: string) => void;
  onCheck: () => void;
  onClear: () => void;
  onLoadSample: (sample: SyntheticSample) => void;
  onRestoreHistory: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

const LEVEL_STYLES: Record<
  VerdictId,
  {
    text: string;
    iconBg: string;
    icon: typeof ShieldCheck;
  }
> = {
  high_risk: {
    text: 'text-red-700',
    iconBg: 'bg-red-50 text-red-600',
    icon: ShieldAlert,
  },
  caution: {
    text: 'text-[#92400E]',
    iconBg: 'bg-amber-50 text-[#B45309]',
    icon: AlertTriangle,
  },
  safe: {
    text: 'text-emerald-700',
    iconBg: 'bg-emerald-50 text-emerald-600',
    icon: ShieldCheck,
  },
};

export function MessageInputPanel({
  language,
  message,
  activeSampleId,
  emptyWarning,
  history,
  onMessageChange,
  onCheck,
  onClear,
  onLoadSample,
  onRestoreHistory,
  onClearHistory,
}: MessageInputPanelProps) {
  const t = getTranslation(language);
  const samples = SYNTHETIC_SAMPLES as SyntheticSample[];
  const [pasteSuccess, setPasteSuccess] = useState(false);

  const handlePaste = async () => {
    try {
      if (navigator.clipboard?.readText) {
        const text = await navigator.clipboard.readText();
        if (text) {
          onMessageChange(text);
          setPasteSuccess(true);
          window.setTimeout(() => setPasteSuccess(false), 1600);
        }
      }
    } catch {
      // Clipboard blocked in some iframe/browser contexts; user can still Ctrl+V manually
      document.getElementById('loan-message-input')?.focus();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      onCheck();
    }
  };

  return (
    <div className="space-y-5">
      {/* Message Paste Card */}
      <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <label
            htmlFor="loan-message-input"
            className="text-base sm:text-lg font-bold text-[#0F2438]"
          >
            {t.inputTitle}
          </label>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePaste}
              className="min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold text-[#0F766E] bg-teal-50 hover:bg-teal-100 border border-teal-200/70 inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
            >
              {pasteSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.pastedFeedback}</span>
                </>
              ) : (
                <>
                  <ClipboardPaste className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.pasteBtn}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="relative">
          <textarea
            id="loan-message-input"
            value={message}
            onChange={(e) => onMessageChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t.inputPlaceholder}
            rows={6}
            className="w-full rounded-xl border border-slate-300 bg-[#F8FBFB] px-4 py-3.5 pb-8 text-[15px] sm:text-base leading-relaxed text-[#0F2438] placeholder:text-slate-400 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0F766E]/10 transition-all resize-y min-h-[168px]"
          />
          <div className="pointer-events-none absolute inset-x-3.5 bottom-2.5 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="hidden sm:inline font-sans text-slate-400">
              {t.shortcutHint}
            </span>
            <span className="ml-auto tabular-nums">{message.length} chars</span>
          </div>
        </div>

        {emptyWarning && (
          <div
            role="alert"
            className="mt-3 flex items-center gap-2 text-sm font-medium text-[#92400E] bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 text-[#B45309]" aria-hidden="true" />
            <span>{t.emptyInputWarning}</span>
          </div>
        )}

        {/* Primary & Clear Actions */}
        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onCheck}
            className="flex-1 min-h-[50px] px-5 py-3 rounded-xl bg-[#0F766E] hover:bg-[#115E59] active:scale-[0.985] text-white font-semibold text-[15px] sm:text-base flex items-center justify-center gap-2 transition-all shadow-sm hover:shadow cursor-pointer whitespace-nowrap"
          >
            <SearchCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>{t.checkBtn}</span>
          </button>

          <button
            type="button"
            onClick={onClear}
            className="sm:w-auto min-h-[50px] px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 active:scale-[0.985] text-[#0F2438] font-semibold text-[15px] sm:text-base flex items-center justify-center gap-2 transition-all border border-slate-200 cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.clearBtn}</span>
          </button>
        </div>

        {/* 1-Click Synthetic Sample Loader */}
        <div className="mt-6 pt-5 border-t border-slate-200/80">
          <div className="mb-3.5">
            <h2 className="text-sm sm:text-[15px] font-bold text-[#0F2438]">
              {t.samplesTitle}
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-600 mt-0.5">
              {t.samplesSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {samples.map((sample) => {
              const isSelected = activeSampleId === sample.id;
              const style = LEVEL_STYLES[sample.expectedLevel];
              const LevelIcon = style.icon;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => onLoadSample(sample)}
                  className={`group min-h-[60px] w-full text-left px-3 py-2.5 rounded-xl border transition-all duration-150 cursor-pointer flex items-center gap-2.5 hover:-translate-y-0.5 ${
                    isSelected
                      ? 'border-[#0F766E] bg-teal-50/75 ring-1 ring-[#0F766E] shadow-sm'
                      : 'border-slate-200 bg-[#F9FBFB] hover:bg-white hover:border-slate-300 hover:shadow-sm'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${style.iconBg}`}
                  >
                    <LevelIcon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] sm:text-sm font-semibold text-[#0F2438] leading-snug truncate">
                      {sample.chipLabel[language] || sample.chipLabel.en}
                    </div>
                    <div className={`text-[11px] font-medium mt-0.5 ${style.text}`}>
                      {sample.tag[language] || sample.tag.en}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* In-Session Recent Local Checks */}
      {history.length > 0 && (
        <section className="bg-white rounded-2xl border border-slate-200/90 p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[#0F2438]">{t.recentChecksTitle}</h2>
            </div>
            <button
              type="button"
              onClick={onClearHistory}
              className="text-xs font-medium text-slate-500 hover:text-[#0F2438] transition-colors cursor-pointer"
            >
              {t.clearHistoryBtn}
            </button>
          </div>

          <ul className="divide-y divide-slate-100">
            {history.map((item) => {
              const style = LEVEL_STYLES[item.verdict];
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onRestoreHistory(item)}
                    className="w-full py-2.5 px-2 -mx-2 rounded-lg hover:bg-slate-50 transition-colors flex items-center justify-between gap-3 text-left cursor-pointer min-h-[44px]"
                  >
                    <span className="text-xs sm:text-[13px] text-slate-700 truncate flex-1">
                      {item.preview}
                    </span>
                    <span
                      className={`text-xs font-mono font-bold tabular-nums shrink-0 ${style.text}`}
                    >
                      {item.score}/100
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* Concise On-Device Privacy Guarantee */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-3">
          <Shield className="w-5 h-5 text-[#0F766E] shrink-0" aria-hidden="true" />
          <h2 className="text-sm sm:text-base font-bold text-[#0F2438]">
            {t.howItWorksTitle}
          </h2>
        </div>
        <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
          {t.howItWorksItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span
                className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0F766E] shrink-0"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
