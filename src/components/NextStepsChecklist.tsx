import { useState, useEffect } from 'react';
import { CheckSquare, Square, PhoneCall, Copy, Check } from 'lucide-react';
import { getTranslation } from '../data/translations.js';
import type { LanguageId, VerdictId } from './types';

interface NextStepsChecklistProps {
  verdict: VerdictId;
  language: LanguageId;
  resetKey: string;
}

export function NextStepsChecklist({ verdict, language, resetKey }: NextStepsChecklistProps) {
  const t = getTranslation(language);
  const steps = t.nextSteps[verdict];
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [copiedHelpline, setCopiedHelpline] = useState(false);

  useEffect(() => {
    setChecked({});
  }, [verdict, resetKey]);

  const toggleItem = (idx: number) => {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = steps.reduce((count, _, idx) => count + (checked[idx] ? 1 : 0), 0);
  const progressPct = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  const handleCopyHelpline = async () => {
    try {
      await navigator.clipboard.writeText('1930');
      setCopiedHelpline(true);
      window.setTimeout(() => setCopiedHelpline(false), 1600);
    } catch {
      setCopiedHelpline(false);
    }
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 animate-fade-in-up">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-[#0F2438]">
            {t.nextStepsTitle}
          </h2>
          <p className="text-xs sm:text-[13px] text-slate-600 mt-0.5">
            {t.nextStepsSubtitle}
          </p>
        </div>
        <span className="text-xs font-mono font-semibold text-[#0F766E] tabular-nums whitespace-nowrap shrink-0 mt-1">
          {t.stepsProgressLabel(completedCount, steps.length)}
        </span>
      </div>

      {/* Checklist progress bar */}
      <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden mb-4">
        <div
          className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <ul className="space-y-2">
        {steps.map((step, idx) => {
          const isDone = Boolean(checked[idx]);
          return (
            <li key={idx}>
              <button
                type="button"
                onClick={() => toggleItem(idx)}
                aria-pressed={isDone}
                className={`w-full min-h-[48px] text-left px-3.5 py-2.5 rounded-xl border flex items-start gap-3 transition-all cursor-pointer ${
                  isDone
                    ? 'bg-emerald-50/60 border-emerald-200 text-slate-500'
                    : 'bg-[#F9FBFB] border-slate-200 text-[#0F2438] hover:bg-white hover:border-slate-300'
                }`}
              >
                {isDone ? (
                  <CheckSquare
                    className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                ) : (
                  <Square
                    className="w-5 h-5 text-slate-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`text-sm sm:text-[15px] leading-relaxed ${
                    isDone ? 'line-through decoration-emerald-600/50' : 'font-medium'
                  }`}
                >
                  {step}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
          <PhoneCall className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
          <span>{t.helplineNote}</span>
        </div>

        <button
          type="button"
          onClick={handleCopyHelpline}
          className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-[#0F2438] inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          {copiedHelpline ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              <span className="text-emerald-700">{t.copiedBtn}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
              <span>{t.copyHelplineBtn}</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
