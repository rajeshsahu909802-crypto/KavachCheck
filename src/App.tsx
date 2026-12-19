/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, useCallback } from 'react';
import { ShieldCheck } from 'lucide-react';
import { analyzeMessage } from './engine/analyzer.js';
import { SYNTHETIC_SAMPLES } from './data/samples.js';
import { LANGUAGES, getTranslation } from './data/translations.js';
import { Header } from './components/Header';
import { MessageInputPanel } from './components/MessageInputPanel';
import { RiskGauge } from './components/RiskGauge';
import { HighlightedMessage } from './components/HighlightedMessage';
import { SignalsBreakdown } from './components/SignalsBreakdown';
import { NextStepsChecklist } from './components/NextStepsChecklist';
import type { AnalysisResult, HistoryItem, LanguageId, SyntheticSample } from './components/types';

const INITIAL_SAMPLE = SYNTHETIC_SAMPLES[0] as SyntheticSample;
const INITIAL_ANALYSIS = analyzeMessage(INITIAL_SAMPLE.text) as AnalysisResult;

function buildHistoryItem(analysis: AnalysisResult): HistoryItem {
  const cleanPreview = analysis.message.replace(/\s+/g, ' ').trim();
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    preview: cleanPreview.length > 52 ? `${cleanPreview.slice(0, 52)}…` : cleanPreview,
    score: analysis.score,
    verdict: analysis.verdict,
    message: analysis.message,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}

export default function App() {
  const [language, setLanguage] = useState<LanguageId>('en');
  const [message, setMessage] = useState<string>(INITIAL_SAMPLE.text);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(INITIAL_SAMPLE.id);
  const [emptyWarning, setEmptyWarning] = useState<boolean>(false);
  const [result, setResult] = useState<AnalysisResult | null>(INITIAL_ANALYSIS);
  const [history, setHistory] = useState<HistoryItem[]>(() => [
    buildHistoryItem(INITIAL_ANALYSIS),
  ]);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [speechSupported] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window,
  );

  const verdictRef = useRef<HTMLDivElement | null>(null);
  const t = getTranslation(language);
  const activeLangMeta = LANGUAGES.find((l) => l.id === language);
  const textDir = activeLangMeta?.dir === 'rtl' ? 'rtl' : 'ltr';

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, [stopSpeech]);

  useEffect(() => {
    stopSpeech();
  }, [language, stopSpeech]);

  const recordHistory = (analysis: AnalysisResult) => {
    setHistory((prev) => {
      const filtered = prev.filter((item) => item.message !== analysis.message);
      return [buildHistoryItem(analysis), ...filtered].slice(0, 4);
    });
  };

  const handleMessageChange = (val: string) => {
    setMessage(val);
    setActiveSampleId(null);
    if (emptyWarning && val.trim()) {
      setEmptyWarning(false);
    }
  };

  const runAnalysis = (textToCheck: string, shouldScrollMobile = false) => {
    stopSpeech();
    if (!textToCheck.trim()) {
      setEmptyWarning(true);
      setResult(null);
      return;
    }
    setEmptyWarning(false);
    const analysis = analyzeMessage(textToCheck) as AnalysisResult;
    setResult(analysis);
    recordHistory(analysis);

    if (shouldScrollMobile && typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.setTimeout(() => {
        verdictRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const handleCheck = () => {
    runAnalysis(message, true);
  };

  const handleClear = () => {
    stopSpeech();
    setMessage('');
    setActiveSampleId(null);
    setEmptyWarning(false);
    setResult(null);
  };

  const handleLoadSample = (sample: SyntheticSample) => {
    setMessage(sample.text);
    setActiveSampleId(sample.id);
    runAnalysis(sample.text, true);
  };

  const handleRestoreHistory = (item: HistoryItem) => {
    const matchedSample = (SYNTHETIC_SAMPLES as SyntheticSample[]).find(
      (s) => s.text === item.message,
    );
    setMessage(item.message);
    setActiveSampleId(matchedSample ? matchedSample.id : null);
    runAnalysis(item.message, true);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleToggleSpeak = () => {
    if (!speechSupported || !result) return;

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    const verdictMeta = t.verdicts[result.verdict];
    const reasonParts: string[] = [];

    result.textSignals.slice(0, 2).forEach((sig) => {
      const copy = t.signalCopy[sig.id as keyof typeof t.signalCopy];
      if (copy) reasonParts.push(copy.title);
    });

    result.urlResults.forEach((url) => {
      const firstFinding = url.findings[0];
      if (firstFinding && firstFinding.severity !== 'safe') {
        const copy = t.urlCopy[firstFinding.id as keyof typeof t.urlCopy];
        if (copy && reasonParts.length < 3) reasonParts.push(copy.title);
      }
    });

    const reasonsText =
      reasonParts.length > 0 ? reasonParts.join('. ') + '.' : verdictMeta.summary;

    const utterance = new SpeechSynthesisUtterance(
      t.speechTemplate(verdictMeta.label, result.score, reasonsText),
    );

    const desiredLang = activeLangMeta?.speechLang || 'en-IN';
    utterance.lang = desiredLang;
    utterance.rate = 0.95;

    const langPrefix = desiredLang.split('-')[0].toLowerCase();
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === desiredLang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix)) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('en'));

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div dir={textDir} className="min-h-screen flex flex-col bg-[#F2F7F7] text-[#0F2438]">
      <Header language={language} onLanguageChange={setLanguage} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Left Column: Input, Actions, 6 Synthetic Samples, Recent Checks & Privacy Guarantee */}
          <div className="lg:col-span-5">
            <MessageInputPanel
              language={language}
              message={message}
              activeSampleId={activeSampleId}
              emptyWarning={emptyWarning}
              history={history}
              onMessageChange={handleMessageChange}
              onCheck={handleCheck}
              onClear={handleClear}
              onLoadSample={handleLoadSample}
              onRestoreHistory={handleRestoreHistory}
              onClearHistory={handleClearHistory}
            />
          </div>

          {/* Right Column: Explainable Verdict Dashboard */}
          <div ref={verdictRef} className="lg:col-span-7 space-y-5 scroll-mt-4">
            {!result || result.isEmpty ? (
              <section className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[340px] animate-fade-in-up">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 border border-teal-100 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-7 h-7 text-[#0F766E]" aria-hidden="true" />
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#0F2438] mb-2">
                  {t.emptyDashboardTitle}
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-600 max-w-md leading-relaxed">
                  {t.emptyDashboardText}
                </p>
              </section>
            ) : (
              <div key={`${result.message}-${result.score}`} className="space-y-5">
                <RiskGauge
                  result={result}
                  language={language}
                  isSpeaking={isSpeaking}
                  speechSupported={speechSupported}
                  onToggleSpeak={handleToggleSpeak}
                />

                <HighlightedMessage result={result} language={language} />

                <SignalsBreakdown result={result} language={language} />

                <NextStepsChecklist
                  verdict={result.verdict}
                  language={language}
                  resetKey={result.message}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-slate-200/90 bg-white mt-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-center text-xs sm:text-[13px] text-slate-600">
          {t.footerText}
        </div>
      </footer>
    </div>
  );
}
