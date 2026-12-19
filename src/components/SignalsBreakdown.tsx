import { MessageSquareWarning, Link2, CheckCircle2, Lock } from 'lucide-react';
import { getTranslation } from '../data/translations.js';
import type { AnalysisResult, LanguageId, Severity } from './types';

interface SignalsBreakdownProps {
  result: AnalysisResult;
  language: LanguageId;
}

const SEVERITY_TEXT_CLASS: Record<Severity, string> = {
  high: 'text-red-700',
  medium: 'text-[#92400E]',
  low: 'text-slate-600',
  safe: 'text-emerald-700',
};

const SEVERITY_BAR_CLASS: Record<Severity, string> = {
  high: 'bg-red-500',
  medium: 'bg-[#B45309]',
  low: 'bg-slate-400',
  safe: 'bg-emerald-500',
};

const SEVERITY_SURFACE_CLASS: Record<Severity, string> = {
  high: 'bg-red-50/55 border-red-200/80',
  medium: 'bg-amber-50/55 border-amber-200/80',
  low: 'bg-slate-50 border-slate-200',
  safe: 'bg-emerald-50/55 border-emerald-200/80',
};

export function SignalsBreakdown({ result, language }: SignalsBreakdownProps) {
  const t = getTranslation(language);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch animate-fade-in-up">
      {/* Text Warning Signs Card */}
      <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200/70 flex items-center justify-center shrink-0">
              <MessageSquareWarning className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
            </div>
            <h2 className="text-base font-bold text-[#0F2438]">
              {t.textSignalsTitle}
            </h2>
          </div>
          <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
            {result.textSignals.length}
          </span>
        </div>

        {result.textSignals.length === 0 ? (
          <div className="flex-1 flex items-center gap-3 rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-4 text-sm text-emerald-900">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span className="leading-relaxed">{t.noTextSignals}</span>
          </div>
        ) : (
          <ul className="space-y-3">
            {result.textSignals.map((sig) => {
              const copy = t.signalCopy[sig.id as keyof typeof t.signalCopy];
              const weightPct = Math.min(100, Math.round((sig.points / 30) * 100));
              return (
                <li
                  key={sig.id}
                  className={`rounded-xl border p-3.5 ${SEVERITY_SURFACE_CLASS[sig.severity]}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0F2438] leading-snug">
                      {copy ? copy.title : sig.id}
                    </h3>
                    <span
                      className={`text-xs font-semibold whitespace-nowrap shrink-0 tabular-nums ${SEVERITY_TEXT_CLASS[sig.severity]}`}
                    >
                      {t.severityLabels[sig.severity]} · +{sig.points} {t.ptsSuffix}
                    </span>
                  </div>

                  {/* Relative severity bar */}
                  <div className="mt-2 h-1.5 w-full rounded-full bg-white/80 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${SEVERITY_BAR_CLASS[sig.severity]}`}
                      style={{ width: `${weightPct}%` }}
                    />
                  </div>

                  <p className="mt-2 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    {copy?.desc}
                  </p>
                  {sig.matches.length > 0 && (
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                      <span className="font-semibold text-slate-700">{t.matchedLabel}</span>{' '}
                      <span className="font-medium text-[#0F2438]">
                        {sig.matches.map((m) => `“${m}”`).join(', ')}
                      </span>
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Static Link Safety Checks Card */}
      <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-teal-50 border border-teal-200/70 flex items-center justify-center shrink-0">
              <Link2 className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
            </div>
            <h2 className="text-base font-bold text-[#0F2438]">
              {t.linkChecksTitle}
            </h2>
          </div>
          <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
            {result.urlResults.length}
          </span>
        </div>

        {result.urlResults.length === 0 ? (
          <div className="flex-1 flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-700">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
            <span className="leading-relaxed">{t.noUrlsFound}</span>
          </div>
        ) : (
          <div className="space-y-4">
            {result.urlResults.map((url, idx) => {
              const statusLabel = url.isOfficial
                ? t.urlStatusOfficial
                : url.riskLevel === 'high' || url.riskLevel === 'medium'
                  ? t.urlStatusRisky
                  : t.urlStatusUnverified;
              const protoLabel =
                url.protocol === 'implicit'
                  ? 'none'
                  : url.protocol.replace(':', '');

              return (
                <div
                  key={`${url.raw}-${idx}`}
                  className={`rounded-xl border p-3.5 ${SEVERITY_SURFACE_CLASS[url.riskLevel]}`}
                >
                  {/* Static Locked URL String (NEVER an <a> tag) */}
                  <div className="flex items-start gap-2 pb-2.5 border-b border-slate-200/70">
                    <Lock className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <code
                      dir="ltr"
                      className="text-xs font-mono font-semibold text-[#0F2438] break-all leading-relaxed select-all"
                    >
                      {url.raw}
                    </code>
                  </div>

                  {/* Static Parsed URL Anatomy (proves zero-fetch inspection) */}
                  <div className="grid grid-cols-3 gap-2 py-2.5 mb-2.5 border-b border-slate-200/70 text-[11px]">
                    <div className="min-w-0">
                      <div className="text-slate-500">{t.urlProtocolLabel}</div>
                      <div className="font-mono font-semibold text-[#0F2438] truncate">
                        {protoLabel}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-slate-500">{t.urlHostLabel}</div>
                      <div className="font-mono font-semibold text-[#0F2438] truncate">
                        {url.hostname}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-slate-500">{t.urlStatusLabel}</div>
                      <div
                        className={`font-semibold truncate ${SEVERITY_TEXT_CLASS[url.riskLevel]}`}
                      >
                        {statusLabel}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {url.findings.map((finding, fIdx) => {
                      const copy = t.urlCopy[finding.id as keyof typeof t.urlCopy];
                      return (
                        <li key={`${finding.id}-${fIdx}`} className="text-xs sm:text-[13px]">
                          <div className="flex items-start justify-between gap-2">
                            <span className="font-bold text-[#0F2438] leading-snug">
                              {copy ? copy.title : finding.id}
                            </span>
                            <span
                              className={`text-xs font-semibold whitespace-nowrap shrink-0 tabular-nums ${SEVERITY_TEXT_CLASS[finding.severity]}`}
                            >
                              {t.severityLabels[finding.severity]}
                              {finding.points > 0 ? ` · +${finding.points} ${t.ptsSuffix}` : ''}
                            </span>
                          </div>
                          <p className="mt-1 text-slate-700 leading-relaxed">
                            {copy?.desc}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
