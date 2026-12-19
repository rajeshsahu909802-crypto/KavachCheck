import { useState } from 'react';
import {
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Volume2,
  Square,
  Lock,
  Copy,
  Check,
} from 'lucide-react';
import { getTranslation } from '../data/translations.js';
import type { AnalysisResult, LanguageId, VerdictId } from './types';

interface RiskGaugeProps {
  result: AnalysisResult;
  language: LanguageId;
  isSpeaking: boolean;
  speechSupported: boolean;
  onToggleSpeak: () => void;
}

const VERDICT_THEME: Record<
  VerdictId,
  {
    arc: string;
    topGlow: string;
    badgeBg: string;
    badgeText: string;
    surfaceBorder: string;
    scoreColor: string;
    icon: typeof ShieldCheck;
  }
> = {
  safe: {
    arc: '#059669',
    topGlow: 'from-emerald-500/8 via-emerald-500/0 to-transparent',
    badgeBg: 'bg-emerald-50 border-emerald-200',
    badgeText: 'text-emerald-800',
    surfaceBorder: 'border-emerald-200/90',
    scoreColor: 'text-emerald-700',
    icon: ShieldCheck,
  },
  caution: {
    arc: '#B45309',
    topGlow: 'from-amber-500/10 via-amber-500/0 to-transparent',
    badgeBg: 'bg-amber-50 border-amber-200',
    badgeText: 'text-[#92400E]',
    surfaceBorder: 'border-amber-200/90',
    scoreColor: 'text-[#B45309]',
    icon: AlertTriangle,
  },
  high_risk: {
    arc: '#DC2626',
    topGlow: 'from-red-500/8 via-red-500/0 to-transparent',
    badgeBg: 'bg-red-50 border-red-200',
    badgeText: 'text-red-800',
    surfaceBorder: 'border-red-200/90',
    scoreColor: 'text-red-700',
    icon: ShieldAlert,
  },
};

function defangText(raw: string): string {
  return raw
    .replace(/https?:\/\//gi, (m) => m.replace('://', '[://]'))
    .replace(/([a-z0-9])\.(com|in|org|net|ly|xyz|top|click|tk|loan|buzz|online|info|co)/gi, '$1[.]$2');
}

export function RiskGauge({
  result,
  language,
  isSpeaking,
  speechSupported,
  onToggleSpeak,
}: RiskGaugeProps) {
  const t = getTranslation(language);
  const verdictMeta = t.verdicts[result.verdict];
  const theme = VERDICT_THEME[result.verdict];
  const VerdictIcon = theme.icon;
  const [copiedReport, setCopiedReport] = useState(false);

  // Precision semi-circular gauge geometry (180° arc from left to right)
  const cx = 90;
  const cy = 88;
  const radius = 68;
  const circumference = Math.PI * radius;
  const clampedScore = Math.max(0, Math.min(100, result.score));

  // Position of the active marker dot along the semi-circle
  const angleRad = Math.PI * (1 - clampedScore / 100);
  const knobX = cx + radius * Math.cos(angleRad);
  const knobY = cy - radius * Math.sin(angleRad);

  // Compute exact layer contributions for transparent score breakdown
  const textPoints = result.textSignals.reduce((sum, s) => sum + s.points, 0);
  const linkPoints = result.urlResults.reduce((sum, u) => sum + u.points, 0);
  const hasRiskyUrl = result.urlResults.some(
    (u) => u.riskLevel === 'high' || u.riskLevel === 'medium',
  );
  const hasHighText = result.textSignals.some((s) => s.severity === 'high');
  const compoundBonus =
    hasHighText && hasRiskyUrl ? 12 : result.textSignals.length >= 2 && hasRiskyUrl ? 8 : 0;

  const handleCopyReport = async () => {
    const reasons: string[] = [];
    result.textSignals.forEach((s) => {
      const c = t.signalCopy[s.id as keyof typeof t.signalCopy];
      if (c) reasons.push(`- ${c.title}`);
    });
    result.urlResults.forEach((u) => {
      if (u.riskLevel !== 'safe') {
        const c = t.urlCopy[u.findings[0]?.id as keyof typeof t.urlCopy];
        reasons.push(`- ${defangText(u.raw)} (${c ? c.title : u.riskLevel})`);
      }
    });

    const summary = [
      t.reportHeader,
      `${verdictMeta.label} · ${t.scoreLabel}: ${result.score}/100`,
      reasons.length > 0 ? reasons.join('\n') : verdictMeta.summary,
      t.helplineNote,
    ].join('\n\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedReport(true);
      window.setTimeout(() => setCopiedReport(false), 1800);
    } catch {
      setCopiedReport(false);
    }
  };

  // Three color-zoned background segments (0-25 Safe, 26-59 Caution, 60-100 High Risk)
  const segSafeLen = circumference * 0.25;
  const segCautionLen = circumference * 0.34;
  const segRiskLen = circumference * 0.41;

  return (
    <section
      className={`bg-white rounded-2xl border shadow-sm overflow-hidden ${theme.surfaceBorder} animate-fade-in-up`}
      aria-live="polite"
    >
      <div className={`bg-gradient-to-b ${theme.topGlow} p-5 sm:p-6`}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          {/* Precision 3-Zone Semi-Circular Score Meter */}
          <div className="flex flex-col items-center shrink-0 mx-auto sm:mx-0">
            <div className="relative w-[196px] h-[112px] flex items-end justify-center">
              <svg
                viewBox="0 0 180 102"
                className="w-full h-full overflow-visible"
                role="img"
                aria-label={`${t.scoreLabel}: ${clampedScore} / 100`}
              >
                {/* 3 muted threshold bands */}
                <path
                  d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
                  fill="none"
                  stroke="#D1FAE5"
                  strokeWidth="12"
                  strokeDasharray={`${segSafeLen - 2} ${circumference}`}
                  strokeDashoffset="0"
                  strokeLinecap="butt"
                />
                <path
                  d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
                  fill="none"
                  stroke="#FEF3C7"
                  strokeWidth="12"
                  strokeDasharray={`${segCautionLen - 2} ${circumference}`}
                  strokeDashoffset={-segSafeLen}
                  strokeLinecap="butt"
                />
                <path
                  d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
                  fill="none"
                  stroke="#FEE2E2"
                  strokeWidth="12"
                  strokeDasharray={`${segRiskLen} ${circumference}`}
                  strokeDashoffset={-(segSafeLen + segCautionLen)}
                  strokeLinecap="butt"
                />

                {/* Active score arc */}
                <path
                  d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
                  fill="none"
                  stroke={theme.arc}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - clampedScore / 100)}
                  className="transition-all duration-500 ease-out"
                />

                {/* Crisp circular marker at active score */}
                <circle
                  cx={knobX}
                  cy={knobY}
                  r="7"
                  fill="#FFFFFF"
                  stroke={theme.arc}
                  strokeWidth="3.5"
                  className="transition-all duration-500 ease-out"
                />
              </svg>

              <div className="absolute inset-x-0 bottom-0 flex flex-col items-center leading-none">
                <span className={`text-[42px] font-bold tracking-tight tabular-nums ${theme.scoreColor}`}>
                  {clampedScore}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 mt-1 tabular-nums">
                  / 100 · {t.scoreLabel}
                </span>
              </div>
            </div>

            <div className="mt-2.5 flex items-center gap-2 text-[11px] font-semibold tabular-nums">
              <span className="text-emerald-700">0–25</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-[#B45309]">26–59</span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span className="text-red-700">60–100</span>
            </div>
          </div>

          {/* Verdict Details, Actions & Layer Score Breakdown */}
          <div className="flex-1 min-w-0">
            <div
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm sm:text-base font-bold ${theme.badgeBg} ${theme.badgeText}`}
            >
              <VerdictIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{verdictMeta.label}</span>
              <span className="text-xs font-mono font-semibold opacity-75 tabular-nums">
                {verdictMeta.range}
              </span>
            </div>

            <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              {verdictMeta.summary}
            </p>

            {/* Transparent Layer Score Contributions */}
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 tabular-nums">
              <span className="font-semibold text-slate-700">{t.scoreBreakdownLabel}:</span>
              <span>
                {t.textLayerLabel}{' '}
                <strong className="font-mono text-[#0F2438]">+{textPoints}</strong>
              </span>
              <span className="text-slate-300" aria-hidden="true">·</span>
              <span>
                {t.linkLayerLabel}{' '}
                <strong className="font-mono text-[#0F2438]">+{linkPoints}</strong>
              </span>
              {compoundBonus > 0 && (
                <>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span>
                    {t.compoundLabel}{' '}
                    <strong className="font-mono text-red-700">+{compoundBonus}</strong>
                  </span>
                </>
              )}
            </div>

            {/* Action Buttons Row */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onToggleSpeak}
                disabled={!speechSupported}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 border transition-all whitespace-nowrap ${
                  !speechSupported
                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                    : isSpeaking
                      ? 'bg-[#0F2438] text-white border-[#0F2438] hover:bg-[#16324C] cursor-pointer shadow-sm'
                      : 'bg-white text-[#0F2438] border-slate-300 hover:bg-slate-50 cursor-pointer shadow-xs'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <span className="inline-flex items-end gap-[2px] h-3.5" aria-hidden="true">
                      <span className="w-[3px] h-full bg-teal-300 rounded-full eq-bar" />
                      <span
                        className="w-[3px] h-full bg-teal-300 rounded-full eq-bar"
                        style={{ animationDelay: '0.18s' }}
                      />
                      <span
                        className="w-[3px] h-full bg-teal-300 rounded-full eq-bar"
                        style={{ animationDelay: '0.36s' }}
                      />
                    </span>
                    <span>{t.stopBtn}</span>
                    <Square className="w-3 h-3 fill-current shrink-0 opacity-80" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 shrink-0 text-[#0F766E]" aria-hidden="true" />
                    <span>{t.listenBtn}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyReport}
                className="min-h-[44px] px-4 py-2 rounded-xl text-sm font-semibold inline-flex items-center gap-2 border border-slate-300 bg-white text-[#0F2438] hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer shadow-xs"
              >
                {copiedReport ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span className="text-emerald-700">{t.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-600 shrink-0" aria-hidden="true" />
                    <span>{t.copyReportBtn}</span>
                  </>
                )}
              </button>
            </div>
            {!speechSupported && (
              <p className="mt-2 text-xs text-slate-500">{t.speechUnsupported}</p>
            )}
          </div>
        </div>
      </div>

      {/* Live On-Device Privacy Proof Footer Strip */}
      <div className="px-5 sm:px-6 py-3 bg-[#F4F9F9] border-t border-slate-200/80 flex items-start sm:items-center gap-2 text-xs sm:text-[13px] font-medium text-[#0F766E] tabular-nums">
        <Lock className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
        <span>{t.privacyProof(result.analysisMs, result.urlsInspectedCount)}</span>
      </div>
    </section>
  );
}
