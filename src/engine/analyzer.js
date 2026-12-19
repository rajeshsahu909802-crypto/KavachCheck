/**
 * KavachCheck — 100% On-Device Dual-Layer Detection Engine
 * Strictly client-side static analysis. Zero network calls. Zero URL fetching.
 */

const OFFICIAL_DOMAIN_SUFFIXES = [
  '.gov.in',
  '.nic.in',
  '.bank.in',
  '.rbi.org.in',
  '.sbi.co.in',
  '.onlinesbi.sbi',
  '.hdfcbank.com',
  '.icicibank.com',
  '.axisbank.com',
  '.kotak.com',
  '.pnbindia.in',
  '.bankofbaroda.in',
  '.canarabank.com',
  '.unionbankofindia.co.in',
  '.npci.org.in',
];

const OFFICIAL_ROOT_DOMAINS = new Set([
  'rbi.org.in',
  'sbi.co.in',
  'onlinesbi.sbi',
  'hdfcbank.com',
  'icicibank.com',
  'axisbank.com',
  'kotak.com',
  'pnbindia.in',
  'bankofbaroda.in',
  'canarabank.com',
  'unionbankofindia.co.in',
  'npci.org.in',
]);

const URL_SHORTENERS = new Set([
  'bit.ly',
  'tinyurl.com',
  'cutt.ly',
  'rb.gy',
  't.co',
  'goo.gl',
  'shorturl.at',
  'is.gd',
  'ow.ly',
  'tiny.cc',
  's.id',
  'rebrand.ly',
  'lnkd.in',
  'buff.ly',
  'v.gd',
  'short.io',
]);

const HIGH_RISK_TLDS = new Set([
  '.xyz',
  '.top',
  '.click',
  '.tk',
  '.loan',
  '.buzz',
  '.ml',
  '.ga',
  '.cf',
  '.gq',
  '.work',
  '.zip',
  '.info',
  '.online',
  '.icu',
  '.vip',
  '.sbs',
  '.monster',
  '.rest',
  '.fit',
  '.cam',
  '.shop',
]);

const BRAND_LOOKALIKE_TOKENS = [
  'sbi',
  'sb1',
  'hdfc',
  'hdf0',
  'icici',
  'ic1ci',
  'axis',
  'ax1s',
  'kotak',
  'pnb',
  'bob',
  'rbi',
  'mudra',
  'pmjdy',
  'pmsvanidhi',
  'paytm',
  'phonepe',
  'bajaj',
  'finserv',
  'aadhaar',
  'yojana',
  'jan-dhan',
  'kisan',
  'bankloan',
  'quickloan',
  'fastloan',
  'instantloan',
  'ezloan',
  'kyc-update',
  'loan-verify',
  'gov-loan',
];

const SUSPICIOUS_PATH_KEYWORDS = [
  'otp',
  'kyc',
  'verify',
  'claim',
  'unlock',
  'approve',
  'bonus',
  'refund',
  'disburse',
  'fee',
  'pay-now',
  'aadhaar',
  'pan-card',
  'update-bank',
];

/**
 * Text red-flag rules covering English, Hindi (Devanagari), and Hinglish.
 * Each rule declares a category key mapped in translations.js.
 */
const TEXT_RULES = [
  {
    id: 'upfront_fee',
    severity: 'high',
    points: 28,
    allowNegationCheck: true,
    patterns: [
      // English
      /(?:pay|send|transfer|deposit)\s+(?:rs\.?|inr|₹)?\s*\d{2,6}/gi,
      /(?:processing|registration|file|verification|insurance|activation|gst|documentation|security|clearance)\s+(?:fee|charge|charges|amount|deposit)/gi,
      /upfront\s+(?:fee|payment|charge|deposit)/gi,
      /refundable\s+(?:fee|deposit|charge|amount)/gi,
      /release\s+charge/gi,
      /₹\s*\d{2,5}\s*(?:only|fee|charge|gst|pehle|pay|bhej|transfer)/gi,
      // Hinglish
      /(?:processing|registration|file|gst|insurance)\s*(?:fee|charge|shulk|paisa)\s*(?:pay|bhej|jama|dena|bharein|lagta)/gi,
      /(?:pehle|pahle|advance)\s*(?:rs\.?|inr|₹)?\s*\d{2,6}\s*(?:bhej|pay|jama|transfer|dena|bharein)/gi,
      /(?:rs\.?|inr|₹)\s*\d{2,6}\s*(?:pay\s*karein|bhejein|jama\s*karein|bharein|transfer\s*karein)/gi,
      /shulk\s*(?:jama|pay|bhejein|dena)/gi,
      /fees\s*(?:pay|jama|transfer|bhej)/gi,
      // Hindi (Devanagari)
      /अग्रिम\s*शुल्क/g,
      /प्रोसेसिंग\s*(?:फीस|शुल्क)/g,
      /पंजीकरण\s*(?:शुल्क|फीस)/g,
      /फाइल\s*चार्ज/g,
      /रजिस्ट्रेशन\s*(?:फीस|चार्ज|शुल्क)/g,
      /₹\s*\d{2,6}\s*(?:भुगतान|जमा|भेजें|दें)/g,
      /(?:फीस|शुल्क|चार्ज)\s*(?:जमा\s*करें|भेजें|भुगतान\s*करें|देना\s*होगा)/g,
      /बीमा\s*(?:शुल्क|राशि)/g,
    ],
  },
  {
    id: 'guaranteed_no_kyc',
    severity: 'high',
    points: 22,
    allowNegationCheck: true,
    patterns: [
      // English
      /100\s*%\s*(?:guaranteed|approved|approval|sure|instant)/gi,
      /guaranteed\s+(?:loan|approval|instant\s+loan|disbursal|cash)/gi,
      /(?:no|without|zero)\s+(?:cibil|credit\s*score|kyc|documents?|paperwork|verification|guarantor|income\s*proof)/gi,
      /(?:low|bad|poor)\s+cibil\s*(?:also|ok|accepted|eligible|no\s*problem)/gi,
      /instant\s+loan\s+(?:approved|approval|in\s*\d+\s*(?:min|minute|minutes|sec))/gi,
      // Hinglish
      /(?:bina|without|zero)\s+(?:kyc|documents?|kagaz|kagjat|cibil|verification|paperwork|guarantor|income\s*proof)/gi,
      /cibil\s*(?:ki\s*zarurat\s*nahi|no\s*check|kharab\s*bhi\s*chalega|nahi\s*chahiye)/gi,
      /100\s*%\s*(?:pakka|guaranteed|approval|loan)/gi,
      /(?:pakka|turant|seedhe\s*khate\s*mein)\s*loan/gi,
      /koi\s+(?:document|kagaz|verification)\s*nahi/gi,
      // Hindi (Devanagari)
      /बिना\s*(?:दस्तावेज़|दस्तावेज|कागजात|कागज|केवाईसी|सिबिल|जांच|गारंटी|आय\s*प्रमाण)/g,
      /100\s*%\s*(?:गारंटी|गारंटीड|पक्का|स्वीकृति|मंजूरी)/g,
      /गारंटीड\s*(?:लोन|ऋण|मंजूरी|अप्रूवल)/g,
      /सिबिल\s*(?:स्कोर\s*)?(?:नहीं\s*चाहिए|जरूरी\s*नहीं|की\s*आवश्यकता\s*नहीं)/g,
      /तुरंत\s*(?:लोन|ऋण)\s*(?:मंजूर|स्वीकृत|पास|मिलेगा)/g,
      /खराब\s*सिबिल/g,
    ],
  },
  {
    id: 'urgency_pressure',
    severity: 'medium',
    points: 16,
    allowNegationCheck: false,
    patterns: [
      // English
      /(?:offer|link|approval|slot|loan)\s*(?:expires?|ends?|closes?|valid\s*only)\s*(?:in|within)?\s*(?:\d+\s*(?:min|mins|minutes?|hr|hrs|hours?)|today|tonight|now)/gi,
      /(?:within|in\s*just)\s*\d{1,2}\s*(?:min|mins|minutes?)\b/gi,
      /(?:last\s+chance|final\s+reminder|final\s+notice|hurry\s+up|act\s+now|limited\s+time\s+only|urgent\s*[:!])/gi,
      /(?:account|loan|application)\s*(?:will\s*be|gets?)\s*(?:blocked|cancelled|frozen|suspended|rejected)\s*(?:today|soon|in\s*\d+)/gi,
      // Hinglish
      /(?:turant|abhi|jaldi|fauran)\s*(?:apply|click|claim|call|message|msg|bhejein|karein)/gi,
      /(?:aaj\s*hi|sirf\s*aaj|aakhiri\s*mauka|akhiri\s*avsar|last\s*chance)/gi,
      /(?:sirf|bas)\s*\d{1,2}\s*(?:minute|min|ghante)\s*(?:mein|bache|tak)/gi,
      /offer\s*(?:khatam|band|expire)\s*(?:ho\s*jayega|hone\s*wala|sirf)/gi,
      // Hindi (Devanagari)
      /आज\s*ही\s*(?:अंतिम\s*अवसर|आवेदन\s*करें|क्लिक\s*करें|लें|आखिरी\s*मौका)/g,
      /अंतिम\s*(?:अवसर|मौका|चेतावनी|सूचना)/g,
      /तुरंत\s*(?:आवेदन|क्लिक|संपर्क|कॉल|अप्लाई|प्राप्त)\s*करें/g,
      /सिर्फ\s*\d{1,2}\s*(?:मिनट|घंटे)\s*(?:में|के\s*लिए|बचे)/g,
      /जल्दी\s*करें/g,
      /ऑफर\s*(?:समाप्त|खत्म)\s*होने\s*वाला/g,
    ],
  },
  {
    id: 'authority_impersonation',
    severity: 'high',
    points: 20,
    allowNegationCheck: true,
    patterns: [
      // English
      /rbi\s*(?:approved|verified|authorized|registered|certified|guaranteed)\s*(?:instant\s*)?(?:loan|app|scheme)?/gi,
      /(?:pm|prime\s*minister|govt|government)\s*(?:yojana|scheme|mudra)\s*(?:instant\s*)?(?:loan|grant|fund|cash)/gi,
      /govt\.?\s*approved\s*loan/gi,
      /mudra\s*(?:instant|direct)\s*loan\s*(?:approved|without)/gi,
      /national\s*loan\s*approval\s*(?:cell|desk|board)/gi,
      /sarkari\s*yojana\s*loan/gi,
      // Hinglish
      /(?:rbi|sarkar|sarkari|pm\s*yojana|mudra\s*yojana)\s*(?:se\s*)?(?:approved|manzoor|certified|instant\s*loan|mili|pass)/gi,
      /pradhan\s*mantri\s*(?:yojana|mudra|loan)/gi,
      // Hindi (Devanagari)
      /(?:आरबीआई|RBI)\s*(?:से\s*)?(?:मान्यता\s*प्राप्त|स्वीकृत|अनुमोदित|प्रमाणित|अप्रूव्ड)/g,
      /प्रधानमंत्री\s*(?:मुद्रा\s*)?(?:योजना|लोन|ऋण)/g,
      /पीएम\s*(?:योजना|लोन|मुद्रा)/g,
      /सरकारी\s*(?:योजना|लोन|ऋण)\s*(?:तुरंत|स्वीकृत|मंजूर)?/g,
      /सरकार\s*द्वारा\s*(?:स्वीकृत|अनुमोदित|मंजूर)/g,
    ],
  },
  {
    id: 'off_platform_contact',
    severity: 'medium',
    points: 18,
    allowNegationCheck: true,
    patterns: [
      // English
      /(?:whatsapp|telegram|signal)\s*(?:me|us|now|on|at|number|no\.?)\s*[:\-]?\s*(?:\+?91[\s\-]?)?[6-9]\d{4}[\s\-]?\d{5}/gi,
      /(?:whatsapp|telegram)\s*(?:only|now|immediately|for\s*loan|to\s*apply|for\s*approval)/gi,
      /(?:message|msg|chat|contact|call)\s*(?:us\s*|me\s*)?(?:on|at)\s*(?:whatsapp|telegram|personal\s*(?:number|no\.?|mobile))/gi,
      /personal\s*(?:mobile|whatsapp|number)/gi,
      /(?:\+?91[\s\-]?)?[6-9]\d{4}[\s\-]?\d{5}/g,
      // Hinglish
      /whatsapp\s*(?:par|pe)\s*(?:msg|message|sampark|call|apply|bhejein|karein)/gi,
      /(?:is|iss)\s*(?:number|no\.?)\s*(?:par|pe)\s*(?:whatsapp|call|msg|sampark|message)\s*(?:karein|karo)/gi,
      /telegram\s*(?:par|pe)\s*(?:join|msg|contact|sampark)/gi,
      // Hindi (Devanagari)
      /(?:व्हाट्सएप|व्हाट्सऐप|टेलीग्राम)\s*(?:पर|नंबर\s*पर)\s*(?:संपर्क|मैसेज|भेजें|कॉल|बात)\s*करें/g,
      /व्यक्तिगत\s*(?:मोबाइल|नंबर|व्हाट्सएप)/g,
      /(?:इस\s*नंबर\s*पर|नीचे\s*दिए\s*नंबर\s*पर)\s*(?:कॉल|मैसेज|संपर्क|व्हाट्सएप)/g,
    ],
  },
  {
    id: 'credential_request',
    severity: 'high',
    points: 24,
    allowNegationCheck: true,
    patterns: [
      // English
      /(?:share|send|enter|submit|provide|upload)\s+(?:your\s+)?(?:otp|pin|cvv|mpin|password|aadhaar|pan|bank\s*details|atm\s*pin)/gi,
      /(?:kyc|otp)\s*(?:share|bhejo|bhejein|submit|update)\s*(?:karein|now|here)/gi,
      // Hinglish
      /(?:otp|pin|cvv|mpin|aadhaar|pan\s*card|password)\s*(?:bhejein|share\s*karein|dein|batayein|send\s*karein)/gi,
      // Hindi (Devanagari)
      /(?:ओटीपी|पिन|सीवीवी|आधार|पैन\s*कार्ड|पासवर्ड)\s*(?:भेजें|साझा\s*करें|बताएं|दर्ज\s*करें|अपलोड\s*करें)/g,
    ],
  },
  {
    id: 'vague_preapproved_lure',
    severity: 'low',
    points: 14,
    allowNegationCheck: true,
    patterns: [
      // English
      /(?:congratulations|congrats)[!,.]?\s*(?:you\s*(?:are|'re)\s*)?(?:pre[\s\-]?approved|selected|eligible)/gi,
      /pre[\s\-]?approved\s*(?:personal\s*)?loan\s*(?:of\s*)?(?:up\s*to|rs\.?|inr|₹)?/gi,
      /special\s+loan\s+offer\s+(?:only\s+)?for\s+you/gi,
      /click\s+(?:here|below|link)\s+to\s+(?:check|claim|activate)\s+(?:your\s+)?(?:limit|loan|offer)/gi,
      // Hinglish
      /badhai\s*ho[!,.]?\s*(?:aapko|aapka|aap)/gi,
      /pre[\s\-]?approved\s*loan/gi,
      /aapke\s*liye\s*(?:khaas|special)\s*loan\s*offer/gi,
      // Hindi (Devanagari)
      /बधाई\s*हो/g,
      /प्री[\s\-]?अप्रूव्ड\s*(?:लोन|ऋण|ऑफर)/g,
      /आपके\s*लिए\s*विशेष\s*(?:लोन|ऋण)\s*ऑफर/g,
    ],
  },
];

// Advisory / negation cues that indicate a bank is WARNING users NOT to fall for a scam.
const NEGATION_PREFIX_RE =
  /(?:never|do\s+not|don't|does\s+not|will\s+never|will\s+not|avoid|beware|stay\s+safe|caution|warning|fraudsters?|scammers?|kabhi\s*(?:bhi\s*)?(?:nahi|mat|na)|mat\s+|na\s+karein|nahi\s+le(?:ti|ta)|कभी\s*(?:भी\s*)?न|साझा\s*न|भुगतान\s*न|नहीं\s*(?:मांगता|मांगती|लेता|लेती)|मत\s+करें|सावधान|धोखाधड़ी)/i;

const NEGATION_SUFFIX_RE =
  /(?:नहीं\s*(?:मांगता|मांगती|लेता|लेती|भेजता|भेजती)|न\s*करें|न\s*दें|न\s*भेजें|साझा\s*न\s*करें|mat\s*karein|na\s*dein|na\s*bhejein|nahi\s*maangta|nahi\s*leta|never\s+asks?|is\s+not\s+required)/i;

// Official Indian awareness disclaimer phrases (strong safe signal when no suspicious links exist).
const SAFETY_ADVISORY_PATTERNS = [
  /never\s+share\s+(?:your\s+)?(?:otp|pin|cvv|password|mpin)/i,
  /do\s+not\s+share\s+(?:your\s+)?(?:otp|pin|cvv|password)/i,
  /does\s+not\s+charge\s+any\s+(?:advance|upfront|processing)/i,
  /never\s+asks?\s+for\s+(?:otp|pin|upfront|fee|money)/i,
  /report\s+(?:fraud|cyber\s*crime|suspicious)/i,
  /cybercrime\.gov\.in|1930/i,
  /(?:ओटीपी|पिन|सीवीवी|पासवर्ड).{0,25}(?:साझा\s*न\s*करें|न\s*बताएं|नहीं\s*मांगता)/,
  /कभी\s*भी.{0,30}(?:नहीं\s*मांगता|नहीं\s*लेता|साझा\s*न\s*करें)/,
  /kabhi\s*bhi.{0,30}(?:share\s*na\s*karein|mat\s*dein|nahi\s*maangta)/i,
];

// Robust URL extraction regex — captures http(s)://, www., bare IPs, and bare domains with known shortener/TLD patterns.
const URL_REGEX =
  /\b(?:https?:\/\/[^\s<>"{}|\\^`]+|www\.[^\s<>"{}|\\^`]+|\d{1,3}(?:\.\d{1,3}){3}(?::\d{1,5})?(?:\/[^\s<>"{}|\\^`]*)?|(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+(?:ly|com|in|org|net|co\.in|gov\.in|nic\.in|bank\.in|sbi|xyz|top|click|tk|loan|buzz|ml|ga|cf|gq|work|zip|info|online|icu|vip|sbs|gy|co|at|gd|cc|id|io|monster|rest|fit|cam|shop)(?:\/[^\s<>"{}|\\^`]*)?)/gi;

function stripTrailingPunctuation(raw) {
  return raw.replace(/[.,;:!?)'"\]]+$/, '');
}

function isIpv4(hostname) {
  const parts = hostname.split('.');
  if (parts.length !== 4) return false;
  return parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) >= 0 && Number(p) <= 255);
}

function isOfficialDomain(hostname) {
  const lower = hostname.toLowerCase().replace(/^www\./, '');
  if (OFFICIAL_ROOT_DOMAINS.has(lower)) return true;
  return OFFICIAL_DOMAIN_SUFFIXES.some((suffix) => lower.endsWith(suffix));
}

function hasLookalikeBrand(hostname) {
  const lower = hostname.toLowerCase().replace(/^www\./, '');
  if (isOfficialDomain(lower)) return false;

  // Normalize common homoglyph substitutions
  const normalized = lower
    .replace(/0/g, 'o')
    .replace(/1/g, 'i')
    .replace(/rn/g, 'm')
    .replace(/5/g, 's');

  // Check both raw and normalized host against brand tokens
  return BRAND_LOOKALIKE_TOKENS.some((token) => {
    if (token.length <= 3) {
      // Avoid false positives like "sbic" inside unrelated words; look for token as label or hyphen-bounded
      const bounded = new RegExp(`(?:^|[.\\-])${token}(?:[.\\-]|$)`, 'i');
      return bounded.test(lower) || bounded.test(normalized) || lower.includes(`${token}loan`) || lower.includes(`${token}kyc`) || lower.includes(`${token}bank`) || lower.includes(`${token}verify`);
    }
    return lower.includes(token) || normalized.includes(token);
  });
}

function isLikelyStandalonePhoneNumber(text, start, end) {
  // Ignore plain dot-separated dates/amounts like "25.00" or "rs.500"
  const snippet = text.slice(start, end);
  if (/^\d+\.\d+$/.test(snippet)) return true;
  return false;
}

/**
 * Check if a matched text phrase sits inside an explicit bank safety warning/negation.
 */
function isNegatedContext(fullText, start, end) {
  const prefix = fullText.slice(Math.max(0, start - 55), start);
  const suffix = fullText.slice(end, Math.min(fullText.length, end + 45));
  if (NEGATION_PREFIX_RE.test(prefix)) return true;
  if (NEGATION_SUFFIX_RE.test(suffix)) return true;
  return false;
}

/**
 * Statically inspect a single URL string without making any network request.
 */
function inspectUrl(rawUrl, start, end) {
  const cleaned = stripTrailingPunctuation(rawUrl);
  const actualEnd = start + cleaned.length;
  const hasExplicitScheme = /^https?:\/\//i.test(cleaned);
  const parseTarget = hasExplicitScheme ? cleaned : `https://${cleaned}`;

  const findings = [];
  let hostname = '';
  let protocol = '';
  let pathname = '';
  let search = '';
  let parseFailed = false;

  try {
    const parsed = new URL(parseTarget);
    hostname = parsed.hostname.toLowerCase();
    protocol = hasExplicitScheme ? parsed.protocol.toLowerCase() : 'implicit';
    pathname = parsed.pathname || '';
    search = parsed.search || '';
  } catch {
    parseFailed = true;
    hostname = cleaned.split('/')[0].toLowerCase();
  }

  // Strip IPv6 brackets if any
  const bareHost = hostname.replace(/^\[|\]$/g, '');
  const rootNoWww = bareHost.replace(/^www\./, '');
  const official = !parseFailed && !cleaned.includes('@') && isOfficialDomain(rootNoWww);

  // 1. Userinfo / @ trick
  if (cleaned.includes('@')) {
    findings.push({
      id: 'url_at_symbol',
      severity: 'high',
      points: 26,
      detail: hostname,
    });
  }

  // 2. Non-HTTPS scheme
  if (protocol === 'http:') {
    findings.push({
      id: 'url_non_https',
      severity: 'high',
      points: 20,
      detail: 'http://',
    });
  }

  // 3. Raw IP address host
  if (isIpv4(bareHost) || /^0x[0-9a-f]+$/i.test(bareHost) || /^\d{8,12}$/.test(bareHost)) {
    findings.push({
      id: 'url_raw_ip',
      severity: 'high',
      points: 30,
      detail: bareHost,
    });
  }

  // 4. URL shortener
  if (URL_SHORTENERS.has(rootNoWww)) {
    findings.push({
      id: 'url_shortener',
      severity: 'medium',
      points: 22,
      detail: rootNoWww,
    });
  }

  // 5. High-risk TLD
  const matchedTld = [...HIGH_RISK_TLDS].find((tld) => rootNoWww.endsWith(tld));
  if (matchedTld) {
    findings.push({
      id: 'url_high_risk_tld',
      severity: 'high',
      points: 24,
      detail: matchedTld,
    });
  }

  // 6. Punycode / IDN homograph
  if (rootNoWww.includes('xn--')) {
    findings.push({
      id: 'url_punycode',
      severity: 'high',
      points: 26,
      detail: rootNoWww,
    });
  }

  // 7. Lookalike / impersonated brand domain
  if (!isIpv4(bareHost) && !URL_SHORTENERS.has(rootNoWww) && hasLookalikeBrand(rootNoWww)) {
    findings.push({
      id: 'url_lookalike_brand',
      severity: 'high',
      points: 28,
      detail: rootNoWww,
    });
  }

  // 8. Excessive hyphens in hostname
  const hyphenCount = (rootNoWww.match(/-/g) || []).length;
  if (!official && hyphenCount >= 2) {
    findings.push({
      id: 'url_excessive_hyphens',
      severity: 'medium',
      points: 14,
      detail: `${hyphenCount} hyphens`,
    });
  }

  // 9. Deep subdomain nesting
  const dotCount = (rootNoWww.match(/\./g) || []).length;
  if (!official && !isIpv4(bareHost) && dotCount >= 3) {
    findings.push({
      id: 'url_deep_subdomain',
      severity: 'medium',
      points: 14,
      detail: rootNoWww,
    });
  }

  // 10. Suspicious path/query words on non-official domain
  const fullPath = `${pathname}${search}`.toLowerCase();
  if (!official && SUSPICIOUS_PATH_KEYWORDS.some((kw) => fullPath.includes(kw))) {
    findings.push({
      id: 'url_suspicious_path',
      severity: 'medium',
      points: 10,
      detail: pathname.slice(0, 32) || '/',
    });
  }

  // Official-format HTTPS domain check (positive verification)
  const isCleanOfficial =
    official &&
    (protocol === 'https:' || protocol === 'implicit') &&
    findings.length === 0;

  if (isCleanOfficial) {
    findings.push({
      id: 'url_official_https',
      severity: 'safe',
      points: 0,
      detail: rootNoWww,
    });
  } else if (findings.length === 0) {
    // Unknown but structurally clean HTTPS domain (slight caution note, low weight)
    findings.push({
      id: 'url_unverified_domain',
      severity: 'low',
      points: 8,
      detail: rootNoWww,
    });
  }

  const maxRisk = findings.reduce((acc, f) => {
    if (f.severity === 'high') return 'high';
    if (f.severity === 'medium' && acc !== 'high') return 'medium';
    if (f.severity === 'low' && acc === 'safe') return 'low';
    return acc;
  }, 'safe');

  const urlPoints = findings.reduce((sum, f) => sum + f.points, 0);

  return {
    raw: cleaned,
    start,
    end: actualEnd,
    hostname: rootNoWww,
    protocol,
    isOfficial: isCleanOfficial,
    riskLevel: maxRisk,
    points: urlPoints,
    findings,
  };
}

/**
 * Merge overlapping spans preferring higher severity, then URL spans, then longer length.
 */
function buildNonOverlappingSpans(candidates) {
  const rank = { high: 3, medium: 2, low: 1, safe: 0 };
  const sorted = [...candidates].sort((a, b) => {
    if (rank[b.severity] !== rank[a.severity]) return rank[b.severity] - rank[a.severity];
    if (a.kind !== b.kind) return a.kind === 'url' ? -1 : 1;
    const lenA = a.end - a.start;
    const lenB = b.end - b.start;
    if (lenB !== lenA) return lenB - lenA;
    return a.start - b.start;
  });

  const accepted = [];
  for (const cand of sorted) {
    if (cand.end <= cand.start) continue;
    const overlaps = accepted.some(
      (existing) => !(cand.end <= existing.start || cand.start >= existing.end),
    );
    if (!overlaps) {
      accepted.push(cand);
    }
  }
  return accepted.sort((a, b) => a.start - b.start);
}

/**
 * Analyze a regional-language loan message strictly on-device.
 * @param {string} rawMessage
 */
export function analyzeMessage(rawMessage) {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const message = String(rawMessage || '');

  if (!message.trim()) {
    return {
      isEmpty: true,
      score: 0,
      verdict: 'safe',
      message: '',
      textSignals: [],
      urlResults: [],
      spans: [],
      analysisMs: 0,
      urlsInspectedCount: 0,
      hasSafetyAdvisory: false,
      bytesSent: 0,
      linksOpened: 0,
    };
  }

  // 1. Static URL extraction & inspection (never opens or fetches URLs)
  const urlResults = [];
  const spanCandidates = [];
  URL_REGEX.lastIndex = 0;
  let urlMatch;
  while ((urlMatch = URL_REGEX.exec(message)) !== null) {
    const start = urlMatch.index;
    const raw = urlMatch[0];
    const end = start + raw.length;
    if (isLikelyStandalonePhoneNumber(message, start, end)) continue;

    // Avoid capturing email addresses like help@bank.in as URLs
    if (start > 0 && message[start - 1] === '@') continue;
    if (raw.includes('@') && !/^https?:\/\//i.test(raw) && !raw.includes('/')) continue;

    const inspected = inspectUrl(raw, start, end);
    urlResults.push(inspected);

    if (inspected.riskLevel !== 'safe') {
      spanCandidates.push({
        start: inspected.start,
        end: inspected.end,
        text: inspected.raw,
        kind: 'url',
        ruleId: inspected.findings[0]?.id || 'url_shortener',
        severity: inspected.riskLevel,
      });
    } else {
      spanCandidates.push({
        start: inspected.start,
        end: inspected.end,
        text: inspected.raw,
        kind: 'url',
        ruleId: 'url_official_https',
        severity: 'safe',
      });
    }
  }

  // Helper to check if a text match lies inside an already extracted URL
  const isInsideUrl = (start, end) =>
    urlResults.some((u) => start >= u.start && end <= u.end);

  // 2. Bilingual / regional text red-flag detection
  const textSignalMap = new Map();

  for (const rule of TEXT_RULES) {
    const matches = [];
    for (const pattern of rule.patterns) {
      const regex = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`);
      let match;
      while ((match = regex.exec(message)) !== null) {
        const start = match.index;
        const matchedText = match[0].trim();
        if (!matchedText) continue;
        const leadingOffset = match[0].indexOf(matchedText);
        const adjStart = start + leadingOffset;
        const adjEnd = adjStart + matchedText.length;

        if (isInsideUrl(adjStart, adjEnd)) continue;

        // Avoid flagging official bank warning advisories (e.g. "never share OTP")
        if (rule.allowNegationCheck && isNegatedContext(message, adjStart, adjEnd)) {
          continue;
        }

        // Ignore official toll-free / helpline numbers (1800..., 1930)
        if (rule.id === 'off_platform_contact' && /^(?:\+?91[\s\-]?)?1800/.test(matchedText)) {
          continue;
        }

        matches.push({ start: adjStart, end: adjEnd, text: matchedText });
        spanCandidates.push({
          start: adjStart,
          end: adjEnd,
          text: matchedText,
          kind: 'text',
          ruleId: rule.id,
          severity: rule.severity,
        });
      }
    }

    if (matches.length > 0) {
      const uniqueExamples = [];
      for (const m of matches) {
        const lower = m.text.toLowerCase();
        if (!uniqueExamples.some((u) => u.toLowerCase() === lower)) {
          uniqueExamples.push(m.text);
        }
      }
      textSignalMap.set(rule.id, {
        id: rule.id,
        severity: rule.severity,
        points: rule.points,
        matchCount: matches.length,
        matches: uniqueExamples.slice(0, 4),
      });
    }
  }

  const textSignals = [...textSignalMap.values()].sort((a, b) => b.points - a.points);

  // 3. Detect legitimate safety-awareness cues
  const hasSafetyAdvisory = SAFETY_ADVISORY_PATTERNS.some((re) => re.test(message));

  // 4. Risk score calculation (0–100) with transparent compounding
  const textPoints = textSignals.reduce((sum, s) => sum + s.points, 0);
  const urlPoints = urlResults.reduce((sum, u) => sum + u.points, 0);

  let rawScore = textPoints + urlPoints;

  // Compound risk bonus when suspicious text combines with a suspicious URL
  const hasRiskyUrl = urlResults.some((u) => u.riskLevel === 'high' || u.riskLevel === 'medium');
  const hasHighText = textSignals.some((s) => s.severity === 'high');
  if (hasHighText && hasRiskyUrl) {
    rawScore += 12;
  } else if (textSignals.length >= 2 && hasRiskyUrl) {
    rawScore += 8;
  }

  // Soft reduction if message carries explicit safety advisory wording and no risky URL
  if (hasSafetyAdvisory && !hasRiskyUrl && textSignals.length === 0) {
    rawScore = 0;
  }

  const score = Math.max(0, Math.min(100, Math.round(rawScore)));

  let verdict = 'safe';
  if (score >= 60) {
    verdict = 'high_risk';
  } else if (score >= 26) {
    verdict = 'caution';
  }

  const spans = buildNonOverlappingSpans(spanCandidates);

  const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const analysisMs = Math.max(0.1, Number((t1 - t0).toFixed(1)));

  return {
    isEmpty: false,
    score,
    verdict,
    message,
    textSignals,
    urlResults,
    spans,
    analysisMs,
    urlsInspectedCount: urlResults.length,
    hasSafetyAdvisory,
    bytesSent: 0,
    linksOpened: 0,
  };
}
