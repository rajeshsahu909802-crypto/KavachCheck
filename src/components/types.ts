export type LanguageId =
  | 'en'
  | 'hi'
  | 'hinglish'
  | 'as'
  | 'bn'
  | 'brx'
  | 'doi'
  | 'gu'
  | 'kn'
  | 'ks'
  | 'kok'
  | 'mai'
  | 'ml'
  | 'mni'
  | 'mr'
  | 'ne'
  | 'or'
  | 'pa'
  | 'sa'
  | 'sat'
  | 'sd'
  | 'ta'
  | 'te'
  | 'ur';

export type Severity = 'high' | 'medium' | 'low' | 'safe';

export type VerdictId = 'safe' | 'caution' | 'high_risk';

export interface TextSignal {
  id: string;
  severity: Severity;
  points: number;
  matchCount: number;
  matches: string[];
}

export interface UrlFinding {
  id: string;
  severity: Severity;
  points: number;
  detail: string;
}

export interface UrlResult {
  raw: string;
  start: number;
  end: number;
  hostname: string;
  protocol: string;
  isOfficial: boolean;
  riskLevel: Severity;
  points: number;
  findings: UrlFinding[];
}

export interface HighlightSpan {
  start: number;
  end: number;
  text: string;
  kind: 'text' | 'url';
  ruleId: string;
  severity: Severity;
}

export interface AnalysisResult {
  isEmpty: boolean;
  score: number;
  verdict: VerdictId;
  message: string;
  textSignals: TextSignal[];
  urlResults: UrlResult[];
  spans: HighlightSpan[];
  analysisMs: number;
  urlsInspectedCount: number;
  hasSafetyAdvisory: boolean;
  bytesSent: number;
  linksOpened: number;
}

export interface SyntheticSample {
  id: string;
  expectedLevel: VerdictId;
  chipLabel: { en: string; hi: string; hinglish: string } & Partial<Record<LanguageId, string>>;
  tag: { en: string; hi: string; hinglish: string } & Partial<Record<LanguageId, string>>;
  text: string;
}

export interface HistoryItem {
  id: string;
  preview: string;
  score: number;
  verdict: VerdictId;
  message: string;
  timestamp: string;
}
