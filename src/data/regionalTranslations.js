/**
 * Core localized overlays for India's 22 Scheduled Languages (Eighth Schedule).
 * Each entry safely merges on top of the complete English fallback inside translations.js.
 */

export const SCHEDULED_LANGUAGE_LIST = [
  // Primary quick-access group
  { id: 'en', label: 'English', nativeLabel: 'English', speechLang: 'en-IN', group: 'primary', dir: 'ltr' },
  { id: 'hi', label: 'Hindi', nativeLabel: 'हिंदी (Hindi)', speechLang: 'hi-IN', group: 'primary', dir: 'ltr' },
  { id: 'hinglish', label: 'Hinglish', nativeLabel: 'Hinglish', speechLang: 'en-IN', group: 'primary', dir: 'ltr' },

  // Remaining 21 of the 22 Constitutional Scheduled Languages of India (Hindi is above)
  { id: 'as', label: 'Assamese', nativeLabel: 'অসমীয়া (Assamese)', speechLang: 'as-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'bn', label: 'Bengali', nativeLabel: 'বাংলা (Bengali)', speechLang: 'bn-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'brx', label: 'Bodo', nativeLabel: "बर' (Bodo)", speechLang: 'hi-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'doi', label: 'Dogri', nativeLabel: 'डोगरी (Dogri)', speechLang: 'hi-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'gu', label: 'Gujarati', nativeLabel: 'ગુજરાતી (Gujarati)', speechLang: 'gu-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'kn', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ (Kannada)', speechLang: 'kn-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'ks', label: 'Kashmiri', nativeLabel: 'कॉशुर (Kashmiri)', speechLang: 'ur-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'kok', label: 'Konkani', nativeLabel: 'कोंकणी (Konkani)', speechLang: 'kok-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'mai', label: 'Maithili', nativeLabel: 'मैथिली (Maithili)', speechLang: 'hi-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'ml', label: 'Malayalam', nativeLabel: 'മലയാളം (Malayalam)', speechLang: 'ml-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'mni', label: 'Manipuri', nativeLabel: 'ꯃꯤꯇꯩꯂꯣꯟ (Manipuri)', speechLang: 'bn-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'mr', label: 'Marathi', nativeLabel: 'मराठी (Marathi)', speechLang: 'mr-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'ne', label: 'Nepali', nativeLabel: 'नेपाली (Nepali)', speechLang: 'ne-NP', group: 'scheduled', dir: 'ltr' },
  { id: 'or', label: 'Odia', nativeLabel: 'ଓଡ଼ିଆ (Odia)', speechLang: 'or-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'pa', label: 'Punjabi', nativeLabel: 'ਪੰਜਾਬੀ (Punjabi)', speechLang: 'pa-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'sa', label: 'Sanskrit', nativeLabel: 'संस्कृतम् (Sanskrit)', speechLang: 'sa-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'sat', label: 'Santali', nativeLabel: 'ᱥᱟᱱᱛᱟᱲᱤ (Santali)', speechLang: 'hi-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'sd', label: 'Sindhi', nativeLabel: 'सिंधी / سنڌي (Sindhi)', speechLang: 'sd-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'ta', label: 'Tamil', nativeLabel: 'தமிழ் (Tamil)', speechLang: 'ta-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'te', label: 'Telugu', nativeLabel: 'తెలుగు (Telugu)', speechLang: 'te-IN', group: 'scheduled', dir: 'ltr' },
  { id: 'ur', label: 'Urdu', nativeLabel: 'اردو (Urdu)', speechLang: 'ur-IN', group: 'scheduled', dir: 'rtl' },
];

export const REGIONAL_OVERLAYS = {
  bn: {
    privacyBanner:
      'অন-ডিভাইস প্রাইভেসি মোড · শুধুমাত্র সিন্থেটিক ডেমো ডেটা — কখনো আসল OTP, PIN বা ব্যাংক তথ্য দেবেন না।',
    heroTitle: 'সন্দেহজনক লোন মেসেজ আপনার ফোনেই ব্যক্তিগতভাবে যাচাই করুন',
    heroSubtitle:
      'যেকোনো ইংরেজি, হিন্দি বা হিংলিশ SMS/WhatsApp লোন মেসেজ পেস্ট করুন। সব যাচাই আপনার ব্রাউজারেই হয় — কোনো লিঙ্ক খোলা হয় না।',
    inputTitle: 'লোন মেসেজ পেস্ট করুন',
    checkBtn: 'মেসেজ যাচাই করুন',
    clearBtn: 'মুছুন',
    samplesTitle: 'একটি ডেমো মেসেজ চেষ্টা করুন',
    scoreLabel: 'ঝুঁকির স্কোর',
    listenBtn: 'ফলাফল শুনুন',
    stopBtn: 'অডিও থামান',
    highlightedTitle: 'চিহ্নিত মেসেজ বিশ্লেষণ',
    textSignalsTitle: 'টেক্সট সতর্কতা সংকেত',
    linkChecksTitle: 'লিঙ্ক নিরাপত্তা যাচাই',
    nextStepsTitle: 'নিরাপদ পরবর্তী পদক্ষেপ',
    verdicts: {
      safe: { label: 'নিরাপদ', range: '0–25' },
      caution: { label: 'সতর্কতা / সন্দেহজনক', range: '26–59' },
      high_risk: { label: 'উচ্চ ঝুঁকিপূর্ণ প্রতারণা', range: '60–100' },
    },
  },
  mr: {
    privacyBanner:
      'ऑन-डिव्हाइस प्रायव्हसी मोड · केवळ सिंथेटिक डेमो डेटा — खरा OTP, PIN किंवा बँक माहिती कधीही टाकू नका.',
    heroTitle: 'संशयास्पद कर्ज संदेश तुमच्या फोनवरच खाजगीरीत्या तपासा',
    heroSubtitle:
      'इंग्रजी, हिंदी किंवा हिंग्लिश SMS/WhatsApp कर्ज संदेश पेस्ट करा. सर्व तपासणी तुमच्या ब्राउझरमध्येच होते आणि कोणतीही लिंक उघडली जात नाही.',
    inputTitle: 'कर्ज संदेश पेस्ट करा',
    checkBtn: 'संदेश तपासा',
    clearBtn: 'साफ करा',
    samplesTitle: 'डेमो संदेश वापरून पहा',
    scoreLabel: 'धोका गुण',
    listenBtn: 'निर्णय ऐका',
    stopBtn: 'ऑडिओ थांबवा',
    highlightedTitle: 'हायलाइट केलेला संदेश',
    textSignalsTitle: 'मजकुरातील धोक्याचे संकेत',
    linkChecksTitle: 'लिंक सुरक्षा तपासणी',
    nextStepsTitle: 'सुरक्षित पुढील पावले',
    verdicts: {
      safe: { label: 'सुरक्षित', range: '0–25' },
      caution: { label: 'सावधगिरी / संशयास्पद', range: '26–59' },
      high_risk: { label: 'उच्च धोका फसवणूक', range: '60–100' },
    },
  },
  te: {
    privacyBanner:
      'ఆన్-డివైస్ ప్రైవసీ మోడ్ · సింథటిక్ డెమో డేటా మాత్రమే — అసలు OTP, PIN లేదా బ్యాంక్ వివరాలు ఎప్పుడూ నమోదు చేయకండి.',
    heroTitle: 'అనుమానాస్పద లోన్ మెసేజ్‌లను మీ ఫోన్‌లోనే ప్రైవేట్‌గా తనిఖీ చేయండి',
    heroSubtitle:
      'ఏదైనా SMS లేదా WhatsApp లోన్ మెసేజ్ పేస్ట్ చేయండి. పరిశీలన మీ బ్రౌజర్‌లోనే జరుగుతుంది — ఏ లింక్ తెరవబడదు.',
    inputTitle: 'లోన్ మెసేజ్ పేస్ట్ చేయండి',
    checkBtn: 'మెసేజ్ తనిఖీ చేయండి',
    clearBtn: 'క్లియర్',
    samplesTitle: 'డెమో మెసేజ్ ప్రయత్నించండి',
    scoreLabel: 'ప్రమాద స్కోరు',
    listenBtn: 'ఫలితం వినండి',
    stopBtn: 'ఆడియో ఆపండి',
    highlightedTitle: 'హైలైట్ చేసిన మెసేజ్',
    textSignalsTitle: 'టెక్స్ట్ హెచ్చరిక సంకేతాలు',
    linkChecksTitle: 'లింక్ భద్రతా తనిఖీలు',
    nextStepsTitle: 'సురక్షిత తదుపరి చర్యలు',
    verdicts: {
      safe: { label: 'సురక్షితం', range: '0–25' },
      caution: { label: 'జాగ్రత్త / అనుమానాస్పదం', range: '26–59' },
      high_risk: { label: 'అధిక ప్రమాద మోసం', range: '60–100' },
    },
  },
  ta: {
    privacyBanner:
      'சாதனத்திற்குள்ளேயே தனியுரிமை முறை · மாதிரி தரவு மட்டுமே — உண்மையான OTP, PIN அல்லது வங்கி விவரங்களை ஒருபோதும் உள்ளிடாதீர்கள்.',
    heroTitle: 'சந்தேகத்திற்குரிய கடன் செய்திகளை உங்கள் போனிலேயே சரிபார்க்கவும்',
    heroSubtitle:
      'எந்த SMS அல்லது WhatsApp கடன் செய்தியையும் ஒட்டவும். ஆய்வு உங்கள் உலாவியில் மட்டுமே நடக்கும் — எந்த இணைப்பும் திறக்கப்படாது.',
    inputTitle: 'கடன் செய்தியை ஒட்டவும்',
    checkBtn: 'செய்தியை சரிபார்',
    clearBtn: 'அழி',
    samplesTitle: 'மாதிரி செய்தியை முயற்சிக்கவும்',
    scoreLabel: 'ஆபத்து மதிப்பெண்',
    listenBtn: 'முடிவை கேட்கவும்',
    stopBtn: 'ஒலியை நிறுத்து',
    highlightedTitle: 'குறிக்கப்பட்ட செய்தி ஆய்வு',
    textSignalsTitle: 'உரை எச்சரிக்கை அறிகுறிகள்',
    linkChecksTitle: 'இணைப்பு பாதுகாப்பு சோதனை',
    nextStepsTitle: 'பாதுகாப்பான அடுத்த படிகள்',
    verdicts: {
      safe: { label: 'பாதுகாப்பானது', range: '0–25' },
      caution: { label: 'எச்சரிக்கை / சந்தேகம்', range: '26–59' },
      high_risk: { label: 'அதிக ஆபத்து மோசடி', range: '60–100' },
    },
  },
  gu: {
    privacyBanner:
      'ઓન-ડિવાઇસ પ્રાઇવસી મોડ · ફક્ત સિન્થેટિક ડેમો ડેટા — ક્યારેય સાચો OTP, PIN કે બેંક માહિતી દાખલ કરશો નહીં.',
    heroTitle: 'શંકાસ્પદ લોન સંદેશા તમારા ફોનમાં જ ખાનગી રીતે તપાસો',
    heroSubtitle:
      'કોઈપણ SMS અથવા WhatsApp લોન સંદેશ પેસ્ટ કરો. સંપૂર્ણ તપાસ તમારા બ્રાઉઝરમાં જ થાય છે અને કોઈ લિંક ખોલાતી નથી.',
    inputTitle: 'લોન સંદેશ પેસ્ટ કરો',
    checkBtn: 'સંદેશ તપાસો',
    clearBtn: 'સાફ કરો',
    samplesTitle: 'ડેમો સંદેશ અજમાવો',
    scoreLabel: 'જોખમ સ્કોર',
    listenBtn: 'પરિણામ સાંભળો',
    stopBtn: 'ઓડિયો રોકો',
    highlightedTitle: 'હાઇલાઇટ કરેલો સંદેશ',
    textSignalsTitle: 'ટેક્સ્ટ ચેતવણી સંકેતો',
    linkChecksTitle: 'લિંક સુરક્ષા તપાસ',
    nextStepsTitle: 'સુરક્ષિત આગળનાં પગલાં',
    verdicts: {
      safe: { label: 'સુરક્ષિત', range: '0–25' },
      caution: { label: 'સાવધાની / શંકાસ્પદ', range: '26–59' },
      high_risk: { label: 'ઉચ્ચ જોખમ છેતરપિંડી', range: '60–100' },
    },
  },
  kn: {
    privacyBanner:
      'ಆನ್-ಡಿವೈಸ್ ಗೌಪ್ಯತೆ ಮೋಡ್ · ಸಿಂಥೆಟಿಕ್ ಡೆಮೊ ಡೇಟಾ ಮಾತ್ರ — ನಿಜವಾದ OTP, PIN ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.',
    heroTitle: 'ಅನುಮಾನಾಸ್ಪದ ಸಾಲದ ಸಂದೇಶಗಳನ್ನು ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲೇ ಖಾಸಗಿಯಾಗಿ ಪರಿಶೀಲಿಸಿ',
    heroSubtitle:
      'ಯಾವುದೇ SMS ಅಥವಾ WhatsApp ಸಾಲದ ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ. ಪರಿಶೀಲನೆಯು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನಡೆಯುತ್ತದೆ — ಯಾವುದೇ ಲಿಂಕ್ ತೆರೆಯುವುದಿಲ್ಲ.',
    inputTitle: 'ಸಾಲದ ಸಂದೇಶ ಅಂಟಿಸಿ',
    checkBtn: 'ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ',
    clearBtn: 'ತೆರವುಗೊಳಿಸಿ',
    samplesTitle: 'ಡೆಮೊ ಸಂದೇಶ ಪ್ರಯತ್ನಿಸಿ',
    scoreLabel: 'ಅಪಾಯದ ಸ್ಕೋರ್',
    listenBtn: 'ತೀರ್ಪು ಕೇಳಿ',
    stopBtn: 'ಆಡಿಯೊ ನಿಲ್ಲಿಸಿ',
    highlightedTitle: 'ಹೈಲೈಟ್ ಮಾಡಿದ ಸಂದೇಶ',
    textSignalsTitle: 'ಪಠ್ಯ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು',
    linkChecksTitle: 'ಲಿಂಕ್ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ',
    nextStepsTitle: 'ಸುರಕ್ಷಿತ ಮುಂದಿನ ಕ್ರಮಗಳು',
    verdicts: {
      safe: { label: 'ಸುರಕ್ಷಿತ', range: '0–25' },
      caution: { label: 'ಎಚ್ಚರಿಕೆ / ಅನುಮಾನಾಸ್ಪದ', range: '26–59' },
      high_risk: { label: 'ಹೆಚ್ಚಿನ ಅಪಾಯ ವಂಚನೆ', range: '60–100' },
    },
  },
  ml: {
    privacyBanner:
      'ഓൺ-ഡിവൈസ് പ്രൈവസി മോഡ് · സിന്തറ്റിക് ഡെമോ ഡാറ്റ മാത്രം — ഒരിക്കലും യഥാർത്ഥ OTP, PIN അല്ലെങ്കിൽ ബാങ്ക് വിവരങ്ങൾ നൽകരുത്.',
    heroTitle: 'സംശയാസ്പദമായ ലോൺ സന്ദേശങ്ങൾ നിങ്ങളുടെ ഫോണിൽ തന്നെ പരിശോധിക്കുക',
    heroSubtitle:
      'ഏത് SMS അല്ലെങ്കിൽ WhatsApp ലോൺ സന്ദേശവും പേസ്റ്റ് ചെയ്യുക. പരിശോധന ബ്രൗസറിൽ തന്നെയാണ് നടക്കുന്നത് — ഒരു ലിങ്കും തുറക്കില്ല.',
    inputTitle: 'ലോൺ സന്ദേശം പേസ്റ്റ് ചെയ്യുക',
    checkBtn: 'സന്ദേശം പരിശോധിക്കുക',
    clearBtn: 'മായ്ക്കുക',
    samplesTitle: 'ഡെമോ സന്ദേശം പരീക്ഷിക്കുക',
    scoreLabel: 'അപകടസാധ്യത സ്കോർ',
    listenBtn: 'വിധി കേൾക്കുക',
    stopBtn: 'ഓഡിയോ നിർത്തുക',
    highlightedTitle: 'ഹൈലൈറ്റ് ചെയ്ത സന്ദേശം',
    textSignalsTitle: 'ടെക്സ്റ്റ് മുന്നറിയിപ്പ് സൂചനകൾ',
    linkChecksTitle: 'ലിങ്ക് സുരക്ഷാ പരിശോധന',
    nextStepsTitle: 'സുരക്ഷിതമായ അടുത്ത ഘട്ടങ്ങൾ',
    verdicts: {
      safe: { label: 'സുരക്ഷിതം', range: '0–25' },
      caution: { label: 'ജാഗ്രത / സംശയാസ്പദം', range: '26–59' },
      high_risk: { label: 'ഉയർന്ന അപകടസാധ്യത തട്ടിപ്പ്', range: '60–100' },
    },
  },
  pa: {
    privacyBanner:
      'ਆਨ-ਡਿਵਾਈਸ ਪ੍ਰਾਈਵੇਸੀ ਮੋਡ · ਸਿਰਫ਼ ਸਿਨਥੈਟਿਕ ਡੈਮੋ ਡੇਟਾ — ਕਦੇ ਵੀ ਅਸਲੀ OTP, PIN ਜਾਂ ਬੈਂਕ ਜਾਣਕਾਰੀ ਨਾ ਭਰੋ।',
    heroTitle: 'ਸ਼ੱਕੀ ਲੋਨ ਸੁਨੇਹਿਆਂ ਦੀ ਜਾਂਚ ਆਪਣੇ ਫ਼ੋਨ ਤੇ ਨਿੱਜੀ ਤੌਰ ਤੇ ਕਰੋ',
    heroSubtitle:
      'ਕੋਈ ਵੀ SMS ਜਾਂ WhatsApp ਲੋਨ ਸੁਨੇਹਾ ਪੇਸਟ ਕਰੋ। ਸਾਰੀ ਜਾਂਚ ਤੁਹਾਡੇ ਬ੍ਰਾਊਜ਼ਰ ਵਿੱਚ ਹੀ ਹੁੰਦੀ ਹੈ — ਕੋਈ ਲਿੰਕ ਨਹੀਂ ਖੁੱਲ੍ਹਦਾ।',
    inputTitle: 'ਲੋਨ ਸੁਨੇਹਾ ਪੇਸਟ ਕਰੋ',
    checkBtn: 'ਸੁਨੇਹਾ ਜਾਂਚੋ',
    clearBtn: 'ਸਾਫ਼ ਕਰੋ',
    samplesTitle: 'ਡੈਮੋ ਸੁਨੇਹਾ ਅਜ਼ਮਾਓ',
    scoreLabel: 'ਜੋਖਮ ਸਕੋਰ',
    listenBtn: 'ਫ਼ੈਸਲਾ ਸੁਣੋ',
    stopBtn: 'ਆਡੀਓ ਰੋਕੋ',
    highlightedTitle: 'ਹਾਈਲਾਈਟ ਕੀਤਾ ਸੁਨੇਹਾ',
    textSignalsTitle: 'ਟੈਕਸਟ ਚੇਤਾਵਨੀ ਸੰਕੇਤ',
    linkChecksTitle: 'ਲਿੰਕ ਸੁਰੱਖਿਆ ਜਾਂਚ',
    nextStepsTitle: 'ਸੁਰੱਖਿਅਤ ਅਗਲੇ ਕਦਮ',
    verdicts: {
      safe: { label: 'ਸੁਰੱਖਿਅਤ', range: '0–25' },
      caution: { label: 'ਸਾਵਧਾਨੀ / ਸ਼ੱਕੀ', range: '26–59' },
      high_risk: { label: 'ਉੱਚ ਜੋਖਮ ਠੱਗੀ', range: '60–100' },
    },
  },
  or: {
    privacyBanner:
      'ଅନ୍-ଡିଭାଇସ୍ ପ୍ରାଇଭେସି ମୋଡ୍ · କେବଳ ସିନ୍ଥେଟିକ୍ ଡେମୋ ଡାଟା — କେବେ ବି ପ୍ରକୃତ OTP, PIN କିମ୍ବା ବ୍ୟାଙ୍କ ତଥ୍ୟ ଦିଅନ୍ତୁ ନାହିଁ।',
    heroTitle: 'ସନ୍ଦେହଜନକ ଲୋନ୍ ମେସେଜ୍ ନିଜ ଫୋନରେ ସୁରକ୍ଷିତ ଭାବେ ଯାଞ୍ଚ କରନ୍ତୁ',
    heroSubtitle:
      'ଯେକୌଣସି SMS କିମ୍ବା WhatsApp ଲୋନ୍ ମେସେଜ୍ ପେଷ୍ଟ କରନ୍ତୁ। ସମସ୍ତ ଯାଞ୍ଚ ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ହିଁ ହୁଏ — କୌଣସି ଲିଙ୍କ୍ ଖୋଲେ ନାହିଁ।',
    inputTitle: 'ଲୋନ୍ ମେସେଜ୍ ପେଷ୍ଟ କରନ୍ତୁ',
    checkBtn: 'ମେସେଜ୍ ଯାଞ୍ଚ କରନ୍ତୁ',
    clearBtn: 'ସଫା କରନ୍ତୁ',
    samplesTitle: 'ଡେମୋ ମେସେଜ୍ ଚେଷ୍ଟା କରନ୍ତୁ',
    scoreLabel: 'ବିପଦ ସ୍କୋର୍',
    listenBtn: 'ଫଳାଫଳ ଶୁଣନ୍ତୁ',
    stopBtn: 'ଅଡିଓ ବନ୍ଦ କରନ୍ତୁ',
    highlightedTitle: 'ଚିହ୍ନିତ ମେସେଜ୍ ବିଶ୍ଳେଷଣ',
    textSignalsTitle: 'ଟେକ୍ସଟ୍ ସତର୍କତା ସଙ୍କେତ',
    linkChecksTitle: 'ଲିଙ୍କ୍ ସୁରକ୍ଷା ଯାଞ୍ଚ',
    nextStepsTitle: 'ସୁରକ୍ଷିତ ପରବର୍ତ୍ତୀ ପଦକ୍ଷେପ',
    verdicts: {
      safe: { label: 'ସୁରକ୍ଷିତ', range: '0–25' },
      caution: { label: 'ସତର୍କତା / ସନ୍ଦେହଜନକ', range: '26–59' },
      high_risk: { label: 'ଉଚ୍ଚ ବିପଦ ଠକାମି', range: '60–100' },
    },
  },
  as: {
    privacyBanner:
      'অন-ডিভাইচ প্ৰাইভেচি মোড · কেৱল ছিন্থেটিক ডেমো ডেটা — কেতিয়াও প্ৰকৃত OTP, PIN বা বেংক তথ্য নিদিব।',
    heroTitle: 'সন্দেহজনক লোন বাৰ্তা আপোনাৰ ফোনতে ব্যক্তিগতভাৱে পৰীক্ষা কৰক',
    heroSubtitle:
      'যিকোনো SMS বা WhatsApp লোন বাৰ্তা পেষ্ট কৰক। সকলো পৰীক্ষা আপোনাৰ ব্ৰাউজাৰতে হয় — কোনো লিংক খোলা নহয়।',
    inputTitle: 'লোন বাৰ্তা পেষ্ট কৰক',
    checkBtn: 'বাৰ্তা পৰীক্ষা কৰক',
    clearBtn: 'মচক',
    samplesTitle: 'ডেমো বাৰ্তা চেষ্টা কৰক',
    scoreLabel: 'বিপদ স্কোৰ',
    listenBtn: 'ফলাফল শুনক',
    stopBtn: 'অডিঅ’ বন্ধ কৰক',
    verdicts: {
      safe: { label: 'সুৰক্ষিত', range: '0–25' },
      caution: { label: 'সতৰ্কতা / সন্দেহজনক', range: '26–59' },
      high_risk: { label: 'উচ্চ বিপদ প্ৰতাৰণা', range: '60–100' },
    },
  },
  ur: {
    privacyBanner:
      'آن ڈیوائس پرائیویسی موڈ · صرف مصنوعی ڈیمو ڈیٹا — کبھی اصلی OTP، PIN یا بینک تفصیلات درج نہ کریں۔',
    heroTitle: 'مشکوک قرض کے پیغامات اپنے فون پر نجی طور پر چیک کریں',
    heroSubtitle:
      'کوئی بھی SMS یا WhatsApp قرض کا پیغام پیسٹ کریں۔ تمام جانچ آپ کے براؤزر میں ہوتی ہے — کوئی لنک نہیں کھولا جاتا۔',
    inputTitle: 'قرض کا پیغام پیسٹ کریں',
    checkBtn: 'پیغام چیک کریں',
    clearBtn: 'صاف کریں',
    samplesTitle: 'ڈیمو پیغام آزمائیں',
    scoreLabel: 'خطرے کا اسکور',
    listenBtn: 'فیصلہ سنیں',
    stopBtn: 'آڈیو روکیں',
    highlightedTitle: 'نمایاں کردہ پیغام',
    textSignalsTitle: 'متن کی انتباہی علامات',
    linkChecksTitle: 'لنک کی حفاظتی جانچ',
    nextStepsTitle: 'محفوظ اگلے اقدامات',
    verdicts: {
      safe: { label: 'محفوظ', range: '0–25' },
      caution: { label: 'احتیاط / مشکوک', range: '26–59' },
      high_risk: { label: 'زیادہ خطرے والا فراڈ', range: '60–100' },
    },
  },
  ne: {
    privacyBanner:
      'अन-डिभाइस गोपनीयता मोड · सिन्थेटिक डेमो डेटा मात्र — वास्तविक OTP, PIN वा बैंक विवरण कहिल्यै नराख्नुहोस्।',
    heroTitle: 'शंकास्पद ऋण सन्देशहरू आफ्नै फोनमा गोप्य रूपमा जाँच गर्नुहोस्',
    heroSubtitle:
      'कुनै पनि SMS वा WhatsApp ऋण सन्देश पेस्ट गर्नुहोस्। सबै जाँच ब्राउजरमै हुन्छ — कुनै लिंक खोलिँदैन।',
    inputTitle: 'ऋण सन्देश पेस्ट गर्नुहोस्',
    checkBtn: 'सन्देश जाँच्नुहोस्',
    clearBtn: 'हटाउनुहोस्',
    samplesTitle: 'डेमो सन्देश परीक्षण गर्नुहोस्',
    scoreLabel: 'जोखिम स्कोर',
    listenBtn: 'निर्णय सुन्नुहोस्',
    stopBtn: 'अडियो रोक्नुहोस्',
    verdicts: {
      safe: { label: 'सुरक्षित', range: '0–25' },
      caution: { label: 'सावधानी / शंकास्पद', range: '26–59' },
      high_risk: { label: 'उच्च जोखिम ठगी', range: '60–100' },
    },
  },
  sa: {
    privacyBanner:
      'यन्त्रस्थ-गोपनीयता-स्थितिः · केवलं कृत्रिम-प्रदर्शन-दत्तांशः — वास्तविक-OTP-PIN-वित्तविवरणं मा प्रविशत।',
    heroTitle: 'सन्दिग्ध-ऋण-सन्देशान् स्वयन्त्रे एव गोपनीयतया परीक्षध्वम्',
    inputTitle: 'ऋणसन्देशं निवेशयत',
    checkBtn: 'सन्देशं परीक्षत',
    clearBtn: 'निर्मलीकुरुत',
    scoreLabel: 'भयाङ्कः',
    verdicts: {
      safe: { label: 'सुरक्षितम्', range: '0–25' },
      caution: { label: 'सावधानम् / सन्दिग्धम्', range: '26–59' },
      high_risk: { label: 'उच्चभय-वञ्चना', range: '60–100' },
    },
  },
  kok: {
    privacyBanner:
      'ऑन-डिव्हाइस गोपनीयता मोड · फकत डेमो डेटा — खरो OTP, PIN वा बँक म्हायती केन्नाच घालूं नाकात.',
    heroTitle: 'दुबावी ऋण संदेश तुमच्या फोनार खाजगीपणान तपासात',
    inputTitle: 'ऋण संदेश पेस्ट करात',
    checkBtn: 'संदेश तपासात',
    clearBtn: 'साफ करात',
    scoreLabel: 'धोको गुण',
    verdicts: {
      safe: { label: 'सुरक्षित', range: '0–25' },
      caution: { label: 'जतनाय / दुबावी', range: '26–59' },
      high_risk: { label: 'उच्च धोको फसवणूक', range: '60–100' },
    },
  },
  mai: {
    privacyBanner:
      'ऑन-डिवाइस गोपनीयता मोड · केवल सिंथेटिक डेमो डेटा — असली OTP, PIN वा बैंक जानकारी कहियो नै दिअ।',
    heroTitle: 'संदिग्ध लोन संदेश अपन फोन पर निजी रूप सँ जाँचू',
    inputTitle: 'लोन संदेश पेस्ट करू',
    checkBtn: 'संदेश जाँचू',
    clearBtn: 'साफ करू',
    scoreLabel: 'जोखिम स्कोर',
    verdicts: {
      safe: { label: 'सुरक्षित', range: '0–25' },
      caution: { label: 'सावधानी / संदिग्ध', range: '26–59' },
      high_risk: { label: 'उच्च जोखिम ठगी', range: '60–100' },
    },
  },
  doi: {
    privacyBanner:
      'ऑन-डिवाइस प्राइवेसी मोड · सिर्फ डेमो डेटा — असली OTP, PIN जां बैंक जानकारी कदें न पाओ।',
    heroTitle: 'शक्की लोन संदेश अपने फोन च ही निजी तौर उप्पर जाचो',
    inputTitle: 'लोन संदेश पेस्ट करो',
    checkBtn: 'संदेश जाचो',
    clearBtn: 'साफ करो',
    scoreLabel: 'जोखिम स्कोर',
    verdicts: {
      safe: { label: 'सुरक्षित', range: '0–25' },
      caution: { label: 'सावधानी / शक्की', range: '26–59' },
      high_risk: { label: 'उच्च जोखिम ठगी', range: '60–100' },
    },
  },
  brx: {
    privacyBanner:
      'अन-डिभाइस प्राइभेसि मड · डेमो डेटा ल — गावनि OTP, PIN एबा बेंक मिथिहोनाय दा हो।',
    heroTitle: 'सन्देह गोनां लन खौरांफोरखौ गावनि फनावनो नाय',
    inputTitle: 'लन खौरां पेस्ट खालाम',
    checkBtn: 'खौरां आनजाद खालाम',
    clearBtn: 'खोमोर',
    scoreLabel: 'रिस्क स्क’र',
    verdicts: {
      safe: { label: 'रैखाथि', range: '0–25' },
      caution: { label: 'सावधान / सन्देह', range: '26–59' },
      high_risk: { label: 'गोजौ रिस्क ठगी', range: '60–100' },
    },
  },
  ks: {
    privacyBanner:
      'آن-डिवाइस प्राइवेसी मोड · केवल डेमो डेटा — असली OTP, PIN या बैंक तफ़सील कभी न लिखें।',
    heroTitle: 'शक वाले कर्ज़ पैग़ाम अपन फ़ोन प्यठ ख़ुफ़िया तौर पर जाँचें',
    inputTitle: 'कर्ज़ पैग़ाम पेस्ट करें',
    checkBtn: 'पैग़ाम जाँचें',
    clearBtn: 'साफ़ करें',
    scoreLabel: 'ख़तरा स्कोर',
    verdicts: {
      safe: { label: 'महफ़ूज़', range: '0–25' },
      caution: { label: 'एहतियात / मशकूक', range: '26–59' },
      high_risk: { label: 'ज़्यादा ख़तरा धोखा', range: '60–100' },
    },
  },
  mni: {
    privacyBanner:
      'ꯑꯣꯟ-ꯗꯤꯚꯥꯏꯁ ꯄ꯭ꯔꯥꯏꯚꯦꯁꯤ ꯃꯣꯗ · ꯗꯦꯃꯣ ꯗꯦꯇꯥ ꯈꯛꯇ — ꯑꯁꯦꯡꯕꯥ OTP, PIN ꯅꯠꯇ꯭ꯔꯒꯥ ꯕꯦꯡꯛ ꯏ-ꯄꯥꯎ ꯄꯤꯔꯣꯏꯗꯕꯅꯤ꯫',
    heroTitle: 'ꯆꯤꯡꯅꯕꯥ ꯂꯣꯟ ꯄꯥꯎꯖꯦꯜꯁꯤꯡ ꯅꯍꯥꯛꯀꯤ ꯐꯣꯟꯗꯥ ꯌꯦꯡꯁꯤꯟꯕꯤꯌꯨ',
    inputTitle: 'ꯂꯣꯟ ꯄꯥꯎꯖꯦꯜ ꯄꯦꯁ꯭ꯠ ꯇꯧꯕꯤꯌꯨ',
    checkBtn: 'ꯄꯥꯎꯖꯦꯜ ꯌꯦꯡꯕꯤꯌꯨ',
    clearBtn: 'ꯁꯦꯡꯗꯣꯛꯎ',
    scoreLabel: 'ꯔꯤꯁ꯭ꯛ ꯁ꯭ꯀꯣꯔ',
    verdicts: {
      safe: { label: 'ꯁꯥꯐꯕꯥ', range: '0–25' },
      caution: { label: 'ꯆꯦꯛꯁꯤꯟꯕꯥ', range: '26–59' },
      high_risk: { label: 'ꯑꯋꯥꯡꯕꯥ ꯈꯨꯗꯣꯡꯊꯤꯕꯥ', range: '60–100' },
    },
  },
  sat: {
    privacyBanner:
      'ᱚᱱ-ᱰᱤᱵᱷᱟᱭᱤᱥ ᱯᱨᱟᱭᱵᱷᱮᱥᱤ ᱢᱳᱰ · ᱰᱮᱢᱳ ᱰᱮᱴᱟ ᱜᱮ — ᱟᱥᱚᱞ OTP, PIN ᱥᱮ ᱵᱮᱝᱠ ᱠᱟᱛᱷᱟ ᱟᱞᱚᱢ ᱮᱢᱟ।',
    heroTitle: 'ᱥᱚᱸᱫᱮᱦ ᱞᱳᱱ ᱠᱷᱚᱵᱚᱨ ᱟᱢᱟᱜ ᱯᱷᱳᱱ ᱨᱮᱜᱮ ᱧᱮᱞ ᱢᱮ',
    inputTitle: 'ᱞᱳᱱ ᱠᱷᱚᱵᱚᱨ ᱯᱮᱥᱴ ᱢᱮ',
    checkBtn: 'ᱠᱷᱚᱵᱚᱨ ᱧᱮᱞ ᱢᱮ',
    clearBtn: 'ᱥᱟᱯᱷᱟ ᱢᱮ',
    scoreLabel: 'ᱨᱤᱥᱠ ᱥᱠᱳᱨ',
    verdicts: {
      safe: { label: 'ᱥᱩᱨᱚᱠᱷᱤᱛ', range: '0–25' },
      caution: { label: 'ᱥᱟᱵᱽᱫᱷᱟᱱ / ᱥᱚᱸᱫᱮᱦ', range: '26–59' },
      high_risk: { label: 'ᱵᱟᱹᱲᱛᱤ ᱠᱷᱚᱛᱨᱟ', range: '60–100' },
    },
  },
  sd: {
    privacyBanner:
      'آن ڊوائس پرائيويسي موڊ · رڳو ڊيمو ڊيٽا — ڪڏهن به اصل OTP، PIN يا بئنڪ تفصيل نه لکو.',
    heroTitle: 'شڪي قرض جا پيغام پنهنجي فون تي خانگي طور چڪاسيو',
    inputTitle: 'قرض جو پيغام پيسٽ ڪريو',
    checkBtn: 'پيغام چڪاسيو',
    clearBtn: 'صاف ڪريو',
    scoreLabel: 'خطري جو اسڪور',
    verdicts: {
      safe: { label: 'محفوظ', range: '0–25' },
      caution: { label: 'احتياط / شڪي', range: '26–59' },
      high_risk: { label: 'وڌيڪ خطري وارو دوکو', range: '60–100' },
    },
  },
};
