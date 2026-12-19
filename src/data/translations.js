/**
 * Localized UI copy, signal explanations, and safe next steps
 * for English, Hinglish, Hindi, and all 22 Indian Scheduled Languages.
 */
import { SCHEDULED_LANGUAGE_LIST, REGIONAL_OVERLAYS } from './regionalTranslations.js';

export const LANGUAGES = SCHEDULED_LANGUAGE_LIST;

export const TRANSLATIONS = {
  en: {
    privacyBanner:
      'On-Device Privacy Mode · Synthetic Demo Data Only — Never enter real OTPs, PINs, or bank credentials.',
    brandName: 'KavachCheck',
    brandSub: '',
    heroTitle: 'Check suspicious loan messages privately on your device',
    heroSubtitle:
      'Paste any English, Hindi, or Hinglish SMS or WhatsApp loan message. Analysis runs locally in your browser without sending text or opening any link.',
    inputTitle: 'Paste loan message',
    inputPlaceholder:
      'Paste a synthetic SMS or WhatsApp loan message here (English, हिंदी, or Hinglish)...',
    checkBtn: 'Check Message',
    clearBtn: 'Clear',
    samplesTitle: 'Try a synthetic sample',
    samplesSubtitle: 'One-click demo messages for quick testing',
    emptyInputWarning: 'Please paste a message or pick a synthetic sample above to check.',
    emptyDashboardTitle: 'Ready for local inspection',
    emptyDashboardText:
      'Paste a loan message on the left or tap any synthetic sample chip. The detector highlights red flags, inspects URLs as static text, and never contacts an external server.',
    scoreLabel: 'Risk Score',
    verdicts: {
      safe: {
        label: 'Safe',
        range: '0–25',
        summary:
          'No scam demands, urgency pressure, or risky link patterns were found. Still verify any lender directly before sharing details.',
      },
      caution: {
        label: 'Caution / Suspicious',
        range: '26–59',
        summary:
          'This message contains vague lures or hidden link patterns. Pause and verify the sender on an official bank portal before clicking anything.',
      },
      high_risk: {
        label: 'High Risk Scam',
        range: '60–100',
        summary:
          'Multiple strong fake-loan warning signs detected. Do not tap the link, pay any upfront fee, or reply on personal WhatsApp numbers.',
      },
    },
    listenBtn: 'Listen to Verdict',
    stopBtn: 'Stop Audio',
    speechUnsupported: 'Voice read-aloud is not supported in this browser.',
    privacyProof: (ms, urls) =>
      `Analyzed locally in ${ms} ms · 0 bytes sent to server · 0 links opened (${urls} URL${urls === 1 ? '' : 's'} checked statically)`,
    highlightedTitle: 'Highlighted Message Inspection',
    highlightedSubtitle:
      'Links are shown as locked plain text — never clickable. Tap or hover a highlight to see why it triggered.',
    legendHigh: 'High Risk Signal',
    legendMedium: 'Caution Signal',
    legendSafe: 'Official-Format HTTPS',
    textSignalsTitle: 'Text Warning Signs',
    linkChecksTitle: 'Link Safety Checks',
    noTextSignals: 'No suspicious text phrases detected across English, Hindi, or Hinglish rules.',
    noUrlsFound: 'No web links or domains found in this message.',
    severityLabels: {
      high: 'High',
      medium: 'Caution',
      low: 'Info',
      safe: 'Verified',
    },
    ptsSuffix: 'pts',
    matchedLabel: 'Matched:',
    nextStepsTitle: 'Safe Next Steps',
    nextStepsSubtitle: 'Check off each calm step as you protect yourself',
    helplineNote:
      'Suspected financial fraud? Call the National Cyber Crime Helpline 1930 or report on the official portal (cybercrime.gov.in).',
    howItWorksTitle: 'On-device privacy guarantee',
    howItWorksItems: [
      'Dual-layer regex and static URL parser runs directly in browser JavaScript.',
      'Suspicious URLs are never fetched, resolved, or rendered as clickable links.',
      'Supports English, Devanagari Hindi, and Hinglish loan scam patterns.',
    ],
    footerText: 'KavachCheck · On-Device Loan Message & Link Checker',
    signalCopy: {
      upfront_fee: {
        title: 'Upfront fee or charge demand',
        desc: 'Legitimate banks deduct approved fees from the loan amount and never ask for advance ₹ charges before disbursal.',
      },
      guaranteed_no_kyc: {
        title: 'Guaranteed / no-KYC / no-CIBIL lure',
        desc: 'Regulated lenders must perform KYC and credit checks. "100% guaranteed" or "zero documents" promises are classic scam hooks.',
      },
      urgency_pressure: {
        title: 'Artificial urgency pressure',
        desc: 'Short deadlines like "10 minutes" or "last chance today" push people to act fast without checking whether the lender is real.',
      },
      authority_impersonation: {
        title: 'Authority or scheme impersonation',
        desc: 'Scammers misuse names like RBI, PM Yojana, or government schemes to look trustworthy. RBI never approves individual SMS loan apps.',
      },
      off_platform_contact: {
        title: 'Off-platform mobile / WhatsApp contact',
        desc: 'Real banks handle applications inside official apps or branches, not through personal mobile numbers or WhatsApp chats.',
      },
      credential_request: {
        title: 'Sensitive credential request',
        desc: 'Requests to send OTP, PIN, CVV, Aadhaar, or bank passwords over message are unsafe and indicate fraud.',
      },
      vague_preapproved_lure: {
        title: 'Unsolicited pre-approved loan lure',
        desc: 'Generic "congratulations / pre-approved" claims often act as bait to drive users to phishing links or fake apps.',
      },
    },
    urlCopy: {
      url_non_https: {
        title: 'Unencrypted HTTP link',
        desc: 'Uses insecure http:// instead of encrypted https://. Official banking portals always enforce HTTPS.',
      },
      url_raw_ip: {
        title: 'Raw IP address instead of domain',
        desc: 'Points to a numeric IP address instead of a registered bank domain — a strong indicator of a temporary scam server.',
      },
      url_shortener: {
        title: 'Shortened / masked link',
        desc: 'Hides the true destination domain. Scammers use shorteners so users cannot recognize fake websites before tapping.',
      },
      url_high_risk_tld: {
        title: 'High-risk domain extension',
        desc: 'Uses a cheap or frequently abused domain ending commonly seen in short-lived fake-loan phishing sites.',
      },
      url_lookalike_brand: {
        title: 'Lookalike bank or scheme domain',
        desc: 'Contains a bank, RBI, or scheme name inside an unofficial domain designed to imitate a trusted lender.',
      },
      url_punycode: {
        title: 'Encoded / lookalike characters (punycode)',
        desc: 'Uses xn-- encoding to disguise non-Latin lookalike letters as a trusted domain name.',
      },
      url_excessive_hyphens: {
        title: 'Too many hyphens in web address',
        desc: 'Long hyphenated domains like "instant-loan-verify" are rarely used by real financial institutions.',
      },
      url_deep_subdomain: {
        title: 'Unusually nested subdomain',
        desc: 'Multiple dots hide the true root domain from quick smartphone reading.',
      },
      url_suspicious_path: {
        title: 'Verification or payment words in path',
        desc: 'The link path asks for KYC, OTP, claim, or fee actions on an unverified domain.',
      },
      url_at_symbol: {
        title: 'Deceptive "@" address trick',
        desc: 'Browsers ignore text before "@" in URLs to mask the actual destination server.',
      },
      url_official_https: {
        title: 'Official-format HTTPS domain',
        desc: 'Uses HTTPS with a recognized official banking or government domain suffix. Always check spelling carefully.',
      },
      url_unverified_domain: {
        title: 'Unverified third-party domain',
        desc: 'Does not match common official bank suffixes. Confirm directly via your bank’s official app before opening.',
      },
    },
    nextSteps: {
      high_risk: [
        'Do not tap or forward any link inside this message.',
        'Never pay processing, GST, registration, or insurance fees in advance.',
        'Do not share OTP, UPI PIN, Aadhaar, PAN, or selfies on WhatsApp.',
        'Block and report the sender number inside your SMS or WhatsApp app.',
        'Check RBI-registered lenders directly on the official bank website.',
      ],
      caution: [
        'Pause before tapping — do not open shortened or masked links directly.',
        'Open your bank’s official mobile app directly to see if any real offer exists.',
        'Never pay any upfront fee to unlock a "pre-approved" loan limit.',
        'If contacted by phone, hang up and call the customer care number on your card.',
      ],
      safe: [
        'This message looks informational, with no detected scam triggers.',
        'Still never share OTP, PIN, or CVV if anyone calls later claiming to follow up.',
        'When checking loan statements, prefer typing the official bank URL manually.',
      ],
    },
    speechTemplate: (verdictLabel, score, topReasons) =>
      `Verdict: ${verdictLabel}. Risk score ${score} out of 100. ${topReasons}`,
    heroStats: [
      { value: '100%', label: 'On-device analysis' },
      { value: '0', label: 'Links ever opened' },
      { value: '3', label: 'Regional modes' },
    ],
    pasteBtn: 'Paste',
    pastedFeedback: 'Pasted',
    shortcutHint: 'Ctrl+Enter to check',
    copyReportBtn: 'Copy Safe Warning',
    copiedBtn: 'Copied',
    scoreBreakdownLabel: 'Score breakdown',
    textLayerLabel: 'Text signals',
    linkLayerLabel: 'Link checks',
    compoundLabel: 'Combined risk',
    recentChecksTitle: 'Recent local checks',
    clearHistoryBtn: 'Clear',
    walkthroughHint: 'Tap any highlighted phrase above to see why it triggered.',
    walkthroughPrev: 'Prev',
    walkthroughNext: 'Next',
    viewHighlighted: 'Highlighted',
    viewPlain: 'Plain text',
    urlProtocolLabel: 'Protocol',
    urlHostLabel: 'Host',
    urlStatusLabel: 'Status',
    urlStatusOfficial: 'Official-format',
    urlStatusRisky: 'Risky pattern',
    urlStatusUnverified: 'Unverified',
    stepsProgressLabel: (done, total) => `${done} of ${total} completed`,
    copyHelplineBtn: 'Copy 1930',
    reportHeader: 'KavachCheck Safety Summary (On-Device)',
  },

  hi: {
    privacyBanner:
      'ऑन-डिवाइस प्राइवेसी मोड · केवल सिंथेटिक डेमो डेटा — असली OTP, PIN या बैंक जानकारी कभी दर्ज न करें।',
    brandName: 'KavachCheck',
    brandSub: '',
    heroTitle: 'संदिग्ध लोन संदेशों की जांच अपने फोन पर निजी तौर पर करें',
    heroSubtitle:
      'अंग्रेज़ी, हिंदी या हिंग्लिश का कोई भी SMS या व्हाट्सएप लोन संदेश पेस्ट करें। पूरी जांच आपके ब्राउज़र में ही होती है — कोई डेटा बाहर नहीं भेजा जाता और कोई लिंक नहीं खोला जाता।',
    inputTitle: 'लोन संदेश पेस्ट करें',
    inputPlaceholder:
      'सिंथेटिक SMS या व्हाट्सएप लोन संदेश यहाँ पेस्ट करें (हिंदी, English, या Hinglish)...',
    checkBtn: 'संदेश जांचें',
    clearBtn: 'साफ़ करें',
    samplesTitle: 'डेमो संदेश आज़माएं',
    samplesSubtitle: 'तुरंत जांच के लिए एक क्लिक में सिंथेटिक उदाहरण चुनें',
    emptyInputWarning: 'कृपया जांच के लिए कोई संदेश पेस्ट करें या ऊपर से डेमो उदाहरण चुनें।',
    emptyDashboardTitle: 'ऑन-डिवाइस जांच के लिए तैयार',
    emptyDashboardText:
      'बाईं ओर संदेश पेस्ट करें या कोई डेमो उदाहरण चुनें। यह टूल संदिग्ध शब्दों और लिंक की जांच बिना इंटरनेट कॉल के करता है।',
    scoreLabel: 'जोखिम स्कोर',
    verdicts: {
      safe: {
        label: 'सुरक्षित',
        range: '0–25',
        summary:
          'इस संदेश में अग्रिम शुल्क, दबाव या खतरनाक लिंक के संकेत नहीं मिले। फिर भी किसी भी जानकारी से पहले आधिकारिक स्रोत से पुष्टि करें।',
      },
      caution: {
        label: 'सावधानी / संदिग्ध',
        range: '26–59',
        summary:
          'इस संदेश में अस्पष्ट लोन ऑफर या छिपा हुआ लिंक है। किसी भी लिंक पर क्लिक करने से पहले बैंक के आधिकारिक पोर्टल पर जांच करें।',
      },
      high_risk: {
        label: 'उच्च जोखिम ठगी',
        range: '60–100',
        summary:
          'फर्जी लोन ठगी के कई गंभीर संकेत मिले हैं। लिंक न खोलें, कोई अग्रिम शुल्क न भेजें और निजी व्हाट्सएप नंबर पर बात न करें।',
      },
    },
    listenBtn: 'निर्णय सुनें',
    stopBtn: 'आवाज़ रोकें',
    speechUnsupported: 'इस ब्राउज़र में आवाज़ पढ़कर सुनाने की सुविधा उपलब्ध नहीं है।',
    privacyProof: (ms, urls) =>
      `${ms} ms में लोकल जांच पूरी · 0 बाइट सर्वर पर भेजे गए · 0 लिंक खोले गए (${urls} URL स्थिर रूप से जांचे गए)`,
    highlightedTitle: 'चिह्नित संदेश विश्लेषण',
    highlightedSubtitle:
      'सभी लिंक लॉक सादे टेक्स्ट में दिखते हैं — क्लिक नहीं किए जा सकते। कारण देखने के लिए चिह्न पर टैप करें।',
    legendHigh: 'उच्च जोखिम संकेत',
    legendMedium: 'सावधानी संकेत',
    legendSafe: 'आधिकारिक HTTPS प्रारूप',
    textSignalsTitle: 'संदेश में चेतावनी संकेत',
    linkChecksTitle: 'लिंक सुरक्षा जांच',
    noTextSignals: 'संदेश के शब्दों में कोई संदिग्ध ठगी पैटर्न नहीं मिला।',
    noUrlsFound: 'इस संदेश में कोई वेब लिंक या डोमेन नहीं मिला।',
    severityLabels: {
      high: 'उच्च',
      medium: 'सावधानी',
      low: 'जानकारी',
      safe: 'सत्यापित',
    },
    ptsSuffix: 'अंक',
    matchedLabel: 'मिला:',
    nextStepsTitle: 'सुरक्षित अगले कदम',
    nextStepsSubtitle: 'खुद को सुरक्षित रखने के लिए हर कदम जांचें',
    helplineNote:
      'वित्तीय ठगी का संदेह हो? राष्ट्रीय साइबर क्राइम हेल्पलाइन 1930 पर कॉल करें या आधिकारिक पोर्टल (cybercrime.gov.in) पर शिकायत करें।',
    howItWorksTitle: 'ऑन-डिवाइस गोपनीयता गारंटी',
    howItWorksItems: [
      'दोहरी जांच प्रणाली सीधे आपके ब्राउज़र के JavaScript में चलती है।',
      'संदिग्ध लिंक को कभी खोला या डाउनलोड नहीं किया जाता।',
      'अंग्रेज़ी, देवनागरी हिंदी और हिंग्लिश ठगी पैटर्न को पहचानता है।',
    ],
    footerText: 'KavachCheck · ऑन-डिवाइस लोन संदेश एवं लिंक जांचकर्ता',
    signalCopy: {
      upfront_fee: {
        title: 'अग्रिम शुल्क या प्रोसेसिंग फीस की मांग',
        desc: 'असली बैंक लोन पास होने से पहले अलग से ₹ शुल्क नहीं मांगते। यह फर्जी लोन का सबसे बड़ा संकेत है।',
      },
      guaranteed_no_kyc: {
        title: 'बिना KYC / बिना सिबिल गारंटीड लोन',
        desc: 'पंजीकृत बैंक हमेशा KYC और सिबिल जांच करते हैं। बिना दस्तावेज़ 100% पक्का लोन अक्सर ठगी होता है।',
      },
      urgency_pressure: {
        title: 'जल्दबाज़ी का कृत्रिम दबाव',
        desc: '“10 मिनट में समाप्त” या “आज ही अंतिम अवसर” कहकर ठग आपको बिना सोचे निर्णय लेने पर मजबूर करते हैं।',
      },
      authority_impersonation: {
        title: 'RBI या सरकारी योजना का नकली नाम',
        desc: 'ठग भरोसा जीतने के लिए RBI या प्रधानमंत्री योजना का नाम लेते हैं। RBI किसी SMS लोन ऐप को मंजूर नहीं करता।',
      },
      off_platform_contact: {
        title: 'निजी मोबाइल / व्हाट्सएप पर संपर्क',
        desc: 'बैंक केवल आधिकारिक ऐप या शाखा से लोन देते हैं, निजी व्हाट्सएप या टेलीग्राम नंबर से नहीं।',
      },
      credential_request: {
        title: 'संवेदनशील जानकारी की मांग',
        desc: 'संदेश में OTP, PIN, CVV, आधार या पासवर्ड मांगना स्पष्ट रूप से धोखाधड़ी है।',
      },
      vague_preapproved_lure: {
        title: 'अस्पष्ट प्री-अप्रूव्ड लोन लालच',
        desc: '“बधाई हो, प्री-अप्रूव्ड लोन” जैसे संदेश अक्सर लोगों को संदिग्ध लिंक पर ले जाने के लिए भेजे जाते हैं।',
      },
    },
    urlCopy: {
      url_non_https: {
        title: 'असुरक्षित HTTP लिंक',
        desc: 'यह https:// के बजाय असुरक्षित http:// का उपयोग करता है। असली बैंक हमेशा HTTPS उपयोग करते हैं।',
      },
      url_raw_ip: {
        title: 'डोमेन की जगह सीधा IP पता',
        desc: 'पंजीकृत बैंक नाम के बजाय संख्याओं वाले IP पते का उपयोग अस्थायी ठगी सर्वर का संकेत है।',
      },
      url_shortener: {
        title: 'छोटा / छिपाया गया लिंक',
        desc: 'यह असली वेबसाइट के नाम को छिपाता है ताकि यूज़र क्लिक करने से पहले धोखा न पकड़ सके।',
      },
      url_high_risk_tld: {
        title: 'जोखिम भरा डोमेन एक्सटेंशन',
        desc: 'सस्ते और अक्सर ठगी में उपयोग होने वाले एक्सटेंशन (.xyz, .top, .loan आदि) का इस्तेमाल हुआ है।',
      },
      url_lookalike_brand: {
        title: 'बैंक या योजना जैसा नकली डोमेन',
        desc: 'अनधिकृत वेबसाइट के नाम में बैंक या सरकारी योजना का नाम मिलाकर भरोसा जीतने की कोशिश की गई है।',
      },
      url_punycode: {
        title: 'छिपे हुए अक्षर (punycode)',
        desc: 'xn-- कोडिंग का उपयोग करके नकली डोमेन को असली जैसा दिखाया जा सकता है।',
      },
      url_excessive_hyphens: {
        title: 'वेब पते में बहुत अधिक हाइफ़न (-)',
        desc: 'लंबे हाइफ़न वाले नाम असली बैंकों द्वारा शायद ही उपयोग किए जाते हैं।',
      },
      url_deep_subdomain: {
        title: 'असामान्य रूप से कई सबडोमेन',
        desc: 'कई डॉट्स असली मुख्य वेबसाइट का नाम छिपाने के लिए इस्तेमाल होते हैं।',
      },
      url_suspicious_path: {
        title: 'लिंक में KYC या भुगतान जैसे शब्द',
        desc: 'असत्यापित डोमेन के पते में OTP, KYC, claim या fee जैसे संवेदनशील शब्द हैं।',
      },
      url_at_symbol: {
        title: 'भ्रामक "@" पता चाल',
        desc: 'ब्राउज़र URL में "@" से पहले का हिस्सा अनदेखा कर देते हैं, जिससे असली सर्वर छिप जाता है।',
      },
      url_official_https: {
        title: 'आधिकारिक प्रारूप वाला HTTPS डोमेन',
        desc: 'यह HTTPS और मान्य बैंकिंग/सरकारी डोमेन प्रारूप में है। फिर भी स्पेलिंग ध्यान से जांचें।',
      },
      url_unverified_domain: {
        title: 'असत्यापित बाहरी डोमेन',
        desc: 'यह सामान्य आधिकारिक बैंक डोमेन सूची से मेल नहीं खाता। बैंक के आधिकारिक ऐप से ही जांचें।',
      },
    },
    nextSteps: {
      high_risk: [
        'इस संदेश के किसी भी लिंक पर क्लिक या फॉरवर्ड न करें।',
        'लोन से पहले प्रोसेसिंग, GST, रजिस्ट्रेशन या बीमा शुल्क कभी न दें।',
        'व्हाट्सएप पर OTP, UPI PIN, आधार, पैन या सेल्फी कभी न भेजें।',
        'SMS या व्हाट्सएप में भेजने वाले नंबर को ब्लॉक और रिपोर्ट करें।',
        'केवल आधिकारिक बैंक वेबसाइट या ऐप पर ही लोन की जांच करें।',
      ],
      caution: [
        'रुकें — छोटे या छिपे हुए लिंक को सीधे न खोलें।',
        'अपने बैंक का आधिकारिक मोबाइल ऐप खोलकर ऑफर की जांच करें।',
        'किसी “प्री-अप्रूव्ड” लोन के लिए अग्रिम भुगतान कभी न करें।',
        'फोन कॉल आने पर अपने कार्ड पर लिखे आधिकारिक नंबर से दोबारा कॉल करें।',
      ],
      safe: [
        'यह संदेश सामान्य सूचनात्मक प्रतीत होता है और इसमें ठगी के संकेत नहीं मिले।',
        'फिर भी बाद में कोई कॉल करके OTP, PIN या CVV मांगे तो बिल्कुल न दें।',
        'EMI या स्टेटमेंट देखने के लिए बैंक का आधिकारिक ऐप ही खोलें।',
      ],
    },
    speechTemplate: (verdictLabel, score, topReasons) =>
      `निर्णय: ${verdictLabel}। जोखिम स्कोर 100 में से ${score}। ${topReasons}`,
    heroStats: [
      { value: '100%', label: 'ऑन-डिवाइस जांच' },
      { value: '0', label: 'लिंक खोले जाते हैं' },
      { value: '3', label: 'भाषा विकल्प' },
    ],
    pasteBtn: 'पेस्ट करें',
    pastedFeedback: 'पेस्ट हो गया',
    shortcutHint: 'जांच हेतु Ctrl+Enter',
    copyReportBtn: 'चेतावनी कॉपी करें',
    copiedBtn: 'कॉपी हो गया',
    scoreBreakdownLabel: 'स्कोर विभाजन',
    textLayerLabel: 'टेक्स्ट संकेत',
    linkLayerLabel: 'लिंक जांच',
    compoundLabel: 'संयुक्त जोखिम',
    recentChecksTitle: 'हाल की लोकल जांच',
    clearHistoryBtn: 'हटाएं',
    walkthroughHint: 'कारण देखने के लिए ऊपर किसी भी चिह्नित शब्द पर टैप करें।',
    walkthroughPrev: 'पिछला',
    walkthroughNext: 'अगला',
    viewHighlighted: 'चिह्नित दृश्य',
    viewPlain: 'सादा टेक्स्ट',
    urlProtocolLabel: 'प्रोटोकॉल',
    urlHostLabel: 'होस्ट',
    urlStatusLabel: 'स्थिति',
    urlStatusOfficial: 'आधिकारिक प्रारूप',
    urlStatusRisky: 'जोखिम भरा',
    urlStatusUnverified: 'असत्यापित',
    stepsProgressLabel: (done, total) => `${total} में से ${done} पूर्ण`,
    copyHelplineBtn: '1930 कॉपी करें',
    reportHeader: 'KavachCheck सुरक्षा सारांश (ऑन-डिवाइस)',
  },

  hinglish: {
    privacyBanner:
      'On-Device Privacy Mode · Sirf Synthetic Demo Data — Asli OTP, PIN ya bank details kabhi mat dalein.',
    brandName: 'KavachCheck',
    brandSub: '',
    heroTitle: 'Suspicious loan message ko apne phone par hi check karein',
    heroSubtitle:
      'Koi bhi English, Hindi ya Hinglish SMS ya WhatsApp loan message paste karein. Saari checking aapke browser mein hoti hai — koi data bahar nahi jaata aur koi link open nahi hota.',
    inputTitle: 'Loan message paste karein',
    inputPlaceholder:
      'Synthetic SMS ya WhatsApp loan message yahan paste karein (English, हिंदी, ya Hinglish)...',
    checkBtn: 'Message Check Karein',
    clearBtn: 'Clear Karein',
    samplesTitle: 'Synthetic demo try karein',
    samplesSubtitle: 'Ek click mein test karne ke liye sample message chunein',
    emptyInputWarning: 'Kripya message paste karein ya upar se koi synthetic sample select karein.',
    emptyDashboardTitle: 'Local checking ke liye ready',
    emptyDashboardText:
      'Left side mein message paste karein ya koi demo sample tap karein. Engine red flags highlight karta hai aur URL ko bina open kiye check karta hai.',
    scoreLabel: 'Risk Score',
    verdicts: {
      safe: {
        label: 'Safe',
        range: '0–25',
        summary:
          'Is message mein advance fee, pressure ya risky link nahi mila. Phir bhi koi detail dene se pehle official bank app se confirm karein.',
      },
      caution: {
        label: 'Caution / Suspicious',
        range: '26–59',
        summary:
          'Is message mein vague offer ya chhupa hua short link hai. Click karne se pehle official bank portal par check karein.',
      },
      high_risk: {
        label: 'High Risk Scam',
        range: '60–100',
        summary:
          'Fake loan scam ke kai strong warning signs mile hain. Link par tap mat karein, koi advance fee mat bhejein, aur WhatsApp par reply mat karein.',
      },
    },
    listenBtn: 'Verdict Sunein',
    stopBtn: 'Audio Rokein',
    speechUnsupported: 'Is browser mein voice read-aloud support nahi hai.',
    privacyProof: (ms, urls) =>
      `${ms} ms mein locally check hua · 0 bytes server par bheje · 0 links open hue (${urls} URL static check)`,
    highlightedTitle: 'Highlighted Message Check',
    highlightedSubtitle:
      'Links sirf locked plain text mein dikhte hain — click nahi honge. Reason dekhne ke liye highlight par tap karein.',
    legendHigh: 'High Risk Signal',
    legendMedium: 'Caution Signal',
    legendSafe: 'Official-Format HTTPS',
    textSignalsTitle: 'Text Warning Signs',
    linkChecksTitle: 'Link Safety Checks',
    noTextSignals: 'Message text mein koi suspicious scam pattern nahi mila.',
    noUrlsFound: 'Is message mein koi web link ya domain nahi mila.',
    severityLabels: {
      high: 'High',
      medium: 'Caution',
      low: 'Info',
      safe: 'Verified',
    },
    ptsSuffix: 'pts',
    matchedLabel: 'Mila:',
    nextStepsTitle: 'Safe Next Steps',
    nextStepsSubtitle: 'Khud ko safe rakhne ke liye har step check karein',
    helplineNote:
      'Financial fraud ka shak ho? National Cyber Crime Helpline 1930 par call karein ya official portal (cybercrime.gov.in) par report karein.',
    howItWorksTitle: 'On-device privacy guarantee',
    howItWorksItems: [
      'Dual-layer regex aur static URL parser seedha browser JS mein chalta hai.',
      'Suspicious links ko kabhi open, fetch ya clickable nahi banaya jaata.',
      'English, Hindi (Devanagari) aur Hinglish scam phrases ko samajhta hai.',
    ],
    footerText: 'KavachCheck · On-Device Loan Message & Link Checker',
    signalCopy: {
      upfront_fee: {
        title: 'Advance fee ya processing charge ki demand',
        desc: 'Asli banks loan disbursal se pehle alag se ₹ fees nahi maangte. Yeh sabse bada fake-loan red flag hai.',
      },
      guaranteed_no_kyc: {
        title: 'Guaranteed / bina KYC / bina CIBIL loan',
        desc: 'Legal lenders hamesha KYC aur CIBIL check karte hain. "Bina documents 100% pakka loan" scam hook hota hai.',
      },
      urgency_pressure: {
        title: 'Artificial urgency / jaldbazi pressure',
        desc: '"10 minute mein khatam" ya "aaj hi last chance" keh kar scammers bina check kiye click karwate hain.',
      },
      authority_impersonation: {
        title: 'RBI ya Sarkari Yojana ka fake naam',
        desc: 'Scammers trust jeetne ke liye RBI ya PM Yojana ka naam use karte hain. RBI koi SMS loan app approve nahi karta.',
      },
      off_platform_contact: {
        title: 'Personal mobile / WhatsApp contact',
        desc: 'Banks official app ya branch se kaam karte hain, personal mobile ya WhatsApp number se nahi.',
      },
      credential_request: {
        title: 'OTP / PIN / Aadhaar maangna',
        desc: 'Message par OTP, PIN, CVV, Aadhaar ya bank password maangna bilkul unsafe hai.',
      },
      vague_preapproved_lure: {
        title: 'Vague pre-approved loan offer',
        desc: '"Badhai ho, pre-approved loan" jaise messages aksar users ko fake links par bhejne ke liye hote hain.',
      },
    },
    urlCopy: {
      url_non_https: {
        title: 'Insecure HTTP link',
        desc: 'Yeh https:// ke bajay unsafe http:// use karta hai. Official bank sites hamesha HTTPS use karti hain.',
      },
      url_raw_ip: {
        title: 'Domain ke bajay raw IP address',
        desc: 'Bank domain ke badle numeric IP address hona fake temporary server ka strong signal hai.',
      },
      url_shortener: {
        title: 'Shortened / chhupa hua link',
        desc: 'Asli website ka naam chhupa deta hai taaki user tap karne se pehle samajh na paaye.',
      },
      url_high_risk_tld: {
        title: 'High-risk domain extension',
        desc: '.xyz, .top, .loan jaise saste domain endings fake-loan phishing sites mein bahut use hote hain.',
      },
      url_lookalike_brand: {
        title: 'Nakli / lookalike bank domain',
        desc: 'Unofficial website mein bank, RBI ya yojana ka naam lagakar nakal ki gayi hai.',
      },
      url_punycode: {
        title: 'Disguised punycode characters',
        desc: 'xn-- encoding se fake letters ko asli bank domain jaisa dikhaya ja sakta hai.',
      },
      url_excessive_hyphens: {
        title: 'Bahut zyada hyphens (-) in URL',
        desc: 'Lambe hyphen wale domains jaise "instant-loan-verify" asli banks use nahi karte.',
      },
      url_deep_subdomain: {
        title: 'Bahut saare nested subdomains',
        desc: 'Zyada dots asli root domain ko phone screen par chhupa dete hain.',
      },
      url_suspicious_path: {
        title: 'Link path mein KYC / fee words',
        desc: 'Unverified domain ke path mein KYC, OTP, claim ya fee jaise risky shabd hain.',
      },
      url_at_symbol: {
        title: 'Deceptive "@" URL trick',
        desc: 'Browsers "@" se pehle ka text ignore karke kisi alag server par bhej dete hain.',
      },
      url_official_https: {
        title: 'Official-format HTTPS domain',
        desc: 'Yeh HTTPS aur recognized bank/gov domain suffix ke saath hai. Phir bhi spelling dhyan se dekhein.',
      },
      url_unverified_domain: {
        title: 'Unverified third-party domain',
        desc: 'Official bank suffix list se match nahi karta. Bank ke official app se confirm karein.',
      },
    },
    nextSteps: {
      high_risk: [
        'Is message ke kisi bhi link par tap ya forward mat karein.',
        'Processing, GST, registration ya insurance fee pehle kabhi mat bhejein.',
        'WhatsApp par OTP, UPI PIN, Aadhaar, PAN ya selfie share mat karein.',
        'Sender number ko SMS ya WhatsApp mein block aur report karein.',
        'Sirf official bank website ya app par hi lender verify karein.',
      ],
      caution: [
        'Rukein — shortened ya chhupa hua link seedha open mat karein.',
        'Apne bank ka official mobile app kholkar real offer check karein.',
        '"Pre-approved" loan unlock karne ke liye advance payment mat karein.',
        'Call aane par card ke peeche wale official customer care number par dial karein.',
      ],
      safe: [
        'Yeh message normal alert jaisa lagta hai, koi scam trigger nahi mila.',
        'Phir bhi baad mein koi OTP, PIN ya CVV maange to bilkul mat batayein.',
        'EMI check karne ke liye hamesha official bank app hi kholein.',
      ],
    },
    speechTemplate: (verdictLabel, score, topReasons) =>
      `Verdict: ${verdictLabel}. Risk score 100 mein se ${score}. ${topReasons}`,
    heroStats: [
      { value: '100%', label: 'On-device checking' },
      { value: '0', label: 'Links open hue' },
      { value: '3', label: 'Language modes' },
    ],
    pasteBtn: 'Paste Karein',
    pastedFeedback: 'Pasted',
    shortcutHint: 'Ctrl+Enter se check',
    copyReportBtn: 'Warning Copy Karein',
    copiedBtn: 'Copied',
    scoreBreakdownLabel: 'Score breakdown',
    textLayerLabel: 'Text signals',
    linkLayerLabel: 'Link checks',
    compoundLabel: 'Combined risk',
    recentChecksTitle: 'Recent local checks',
    clearHistoryBtn: 'Clear',
    walkthroughHint: 'Reason dekhne ke liye upar kisi highlighted phrase par tap karein.',
    walkthroughPrev: 'Pichhla',
    walkthroughNext: 'Agla',
    viewHighlighted: 'Highlighted',
    viewPlain: 'Plain text',
    urlProtocolLabel: 'Protocol',
    urlHostLabel: 'Host',
    urlStatusLabel: 'Status',
    urlStatusOfficial: 'Official-format',
    urlStatusRisky: 'Risky pattern',
    urlStatusUnverified: 'Unverified',
    stepsProgressLabel: (done, total) => `${total} mein se ${done} complete`,
    copyHelplineBtn: 'Copy 1930',
    reportHeader: 'KavachCheck Safety Summary (On-Device)',
  },
};

// Merge every scheduled regional language cleanly on top of the complete English base.
for (const [langId, overlay] of Object.entries(REGIONAL_OVERLAYS)) {
  const base = TRANSLATIONS.en;
  TRANSLATIONS[langId] = {
    ...base,
    ...overlay,
    verdicts: {
      safe: { ...base.verdicts.safe, ...(overlay.verdicts?.safe || {}) },
      caution: { ...base.verdicts.caution, ...(overlay.verdicts?.caution || {}) },
      high_risk: { ...base.verdicts.high_risk, ...(overlay.verdicts?.high_risk || {}) },
    },
    severityLabels: {
      ...base.severityLabels,
      ...(overlay.severityLabels || {}),
    },
    signalCopy: {
      ...base.signalCopy,
      ...(overlay.signalCopy || {}),
    },
    urlCopy: {
      ...base.urlCopy,
      ...(overlay.urlCopy || {}),
    },
    nextSteps: {
      ...base.nextSteps,
      ...(overlay.nextSteps || {}),
    },
  };
}

/**
 * Safely retrieve localized UI copy for any supported language ID.
 * @param {string} langId
 * @returns {typeof TRANSLATIONS.en}
 */
export function getTranslation(langId) {
  return TRANSLATIONS[langId] || TRANSLATIONS.en;
}

