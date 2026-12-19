import { useState, useEffect } from 'react';
import { Eye, Lock, ChevronLeft, ChevronRight } from 'lucide-react';
import { getTranslation } from '../data/translations.js';
import type { AnalysisResult, HighlightSpan, LanguageId, Severity } from './types';

interface HighlightedMessageProps {
  result: AnalysisResult;
  language: LanguageId;
}

const SPAN_STYLES: Record<Severity, string> = {
  high: 'bg-red-100 text-red-900 border-b-2 border-red-500 hover:bg-red-200/80',
  medium: 'bg-amber-100 text-[#78350F] border-b-2 border-[#B45309] hover:bg-amber-200/80',
  low: 'bg-amber-50 text-[#78350F] border-b-2 border-amber-400 hover:bg-amber-100',
  safe: 'bg-emerald-50 text-emerald-900 border-b-2 border-emerald-500 hover:bg-emerald-100',
};

export function HighlightedMessage({ result, language }: HighlightedMessageProps) {
  const t = getTranslation(language);
  const [selectedSpanIdx, setSelectedSpanIdx] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'highlighted' | 'plain'>('highlighted');

  useEffect(() => {
    setSelectedSpanIdx(null);
    setViewMode('highlighted');
  }, [result.message]);

  const getSpanExplanation = (span: HighlightSpan) => {
    if (span.kind === 'url') {
      const entry = t.urlCopy[span.ruleId as keyof typeof t.urlCopy];
      if (entry) return entry;
    } else {
      const entry = t.signalCopy[span.ruleId as keyof typeof t.signalCopy];
      if (entry) return entry;
    }
    return {
      title: span.text,
      desc: t.highlightedSubtitle,
    };
  };

  // Build ordered text + highlighted segments safely without innerHTML
  const segments: Array<
    | { type: 'plain'; text: string; key: string }
    | { type: 'span'; span: HighlightSpan; spanIndex: number; key: string }
  > = [];

  let cursor = 0;
  result.spans.forEach((span, idx) => {
    if (span.start > cursor) {
      segments.push({
        type: 'plain',
        text: result.message.slice(cursor, span.start),
        key: `plain-${cursor}`,
      });
    }
    segments.push({
      type: 'span',
      span,
      spanIndex: idx,
      key: `span-${idx}-${span.start}`,
    });
    cursor = span.end;
  });

  if (cursor < result.message.length) {
    segments.push({
      type: 'plain',
      text: result.message.slice(cursor),
      key: `plain-end-${cursor}`,
    });
  }

  const activeSpan = selectedSpanIdx !== null ? result.spans[selectedSpanIdx] : null;
  const activeExplain = activeSpan ? getSpanExplanation(activeSpan) : null;
  const totalSpans = result.spans.length;

  const stepSpan = (delta: number) => {
    if (totalSpans === 0) return;
    if (selectedSpanIdx === null) {
      setSelectedSpanIdx(delta > 0 ? 0 : totalSpans - 1);
      return;
    }
    setSelectedSpanIdx((selectedSpanIdx + delta + totalSpans) % totalSpans);
  };

  return (
    <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-[#0F766E] shrink-0" aria-hidden="true" />
          <h2 className="text-base sm:text-lg font-bold text-[#0F2438]">
            {t.highlightedTitle}
          </h2>
        </div>

        {/* Interactive View Switcher */}
        <div
          role="group"
          aria-label="Message view mode"
          className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200 self-start sm:self-auto"
        >
          <button
            type="button"
            onClick={() => setViewMode('highlighted')}
            aria-pressed={viewMode === 'highlighted'}
            className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'highlighted'
                ? 'bg-white text-[#0F2438] shadow-xs'
                : 'text-slate-600 hover:text-[#0F2438]'
            }`}
          >
            {t.viewHighlighted}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('plain')}
            aria-pressed={viewMode === 'plain'}
            className={`min-h-[32px] px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              viewMode === 'plain'
                ? 'bg-white text-[#0F2438] shadow-xs'
                : 'text-slate-600 hover:text-[#0F2438]'
            }`}
          >
            {t.viewPlain}
          </button>
        </div>
      </div>

      <p className="text-xs sm:text-[13px] text-slate-600 mb-3 leading-relaxed">
        {t.highlightedSubtitle}
      </p>

      {/* Compact Legend */}
      {viewMode === 'highlighted' && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600 mb-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-red-200 border border-red-500" aria-hidden="true" />
            <span>{t.legendHigh}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-amber-200 border border-[#B45309]" aria-hidden="true" />
            <span>{t.legendMedium}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-200 border border-emerald-500" aria-hidden="true" />
            <span>{t.legendSafe}</span>
          </span>
        </div>
      )}

      {/* Locked non-clickable message rendering */}
      <div className="rounded-xl bg-[#F4F8F8] border border-slate-200 p-4 sm:p-5 text-[15px] sm:text-base leading-[1.95] text-[#0F2438] whitespace-pre-wrap break-words select-text">
        {viewMode === 'plain'
          ? result.message
          : segments.map((seg) => {
              if (seg.type === 'plain') {
                return <span key={seg.key}>{seg.text}</span>;
              }
              const isSelected = selectedSpanIdx === seg.spanIndex;
              const isUrl = seg.span.kind === 'url';
              const info = getSpanExplanation(seg.span);

              return (
                <button
                  key={seg.key}
                  type="button"
                  onClick={() =>
                    setSelectedSpanIdx(isSelected ? null : seg.spanIndex)
                  }
                  title={info.title}
                  className={`inline align-baseline rounded-md px-1.5 py-0.5 mx-0.5 font-medium transition-all cursor-pointer text-left ${
                    isUrl ? 'font-mono text-[13px] sm:text-[14px] break-all' : ''
                  } ${SPAN_STYLES[seg.span.severity]} ${
                    isSelected ? 'ring-2 ring-[#0F2438] ring-offset-1 shadow-xs' : ''
                  }`}
                >
                  {isUrl && (
                    <Lock
                      className="inline w-3 h-3 mr-1 -mt-0.5 shrink-0 opacity-80"
                      aria-hidden="true"
                    />
                  )}
                  <span>{seg.span.text}</span>
                </button>
              );
            })}
      </div>

      {/* Guided Flag Walkthrough Bar */}
      {viewMode === 'highlighted' && totalSpans > 0 && (
        <div
          role="status"
          className="mt-3 rounded-xl border border-slate-200 bg-slate-50/90 px-4 py-3 text-sm text-[#0F2438]"
        >
          {activeSpan && activeExplain ? (
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-[#0F2438]">{activeExplain.title}</span>
                <span className="text-xs font-mono text-slate-600 break-all">
                  “{activeSpan.text}”
                </span>
              </div>
              <p className="text-slate-700 leading-relaxed text-[13px] sm:text-sm">
                {activeExplain.desc}
              </p>
              {totalSpans > 1 && (
                <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-slate-500 tabular-nums">
                    {(selectedSpanIdx ?? 0) + 1} / {totalSpans}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepSpan(-1)}
                      className="min-h-[34px] px-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-[#0F2438] inline-flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.walkthroughPrev}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSpan(1)}
                      className="min-h-[34px] px-2.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-[#0F2438] inline-flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <span>{t.walkthroughNext}</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs sm:text-[13px] text-slate-600">
                {t.walkthroughHint}
              </span>
              <button
                type="button"
                onClick={() => setSelectedSpanIdx(0)}
                className="min-h-[34px] px-3 rounded-lg bg-white border border-slate-300 hover:bg-slate-100 text-xs font-semibold text-[#0F2438] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                <span>{t.walkthroughNext}</span>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
