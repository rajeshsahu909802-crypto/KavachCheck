/**
 * Synthetic Demo Messages for DECODEP HackDay 2.0 Challenge FIN07.
 * Strictly fictional demo content — zero real bank credentials, OTPs, or live links.
 */

export const SYNTHETIC_SAMPLES = [
  {
    id: 'hinglish_scam',
    expectedLevel: 'high_risk',
    chipLabel: {
      en: 'Hinglish Fee Scam',
      hi: 'हिंग्लिश शुल्क ठगी',
      hinglish: 'Hinglish Fee Scam',
    },
    tag: {
      en: 'High Risk · Hinglish',
      hi: 'उच्च जोखिम · हिंग्लिश',
      hinglish: 'High Risk · Hinglish',
    },
    text: 'Badhai ho! Aapka Rs. 2,00,000 instant loan 100% approved hai bina documents ke. Offer sirf 10 minute mein khatam ho jayega! Turant apply karein aur ₹499 processing fee pay karein: https://bit.ly/demo-loan-99x',
  },
  {
    id: 'hindi_scam',
    expectedLevel: 'high_risk',
    chipLabel: {
      en: 'Hindi RBI / IP Scam',
      hi: 'हिंदी RBI / IP ठगी',
      hinglish: 'Hindi RBI / IP Scam',
    },
    text: 'तुरंत ₹5,00,000 लोन बिना दस्तावेज़ और बिना सिबिल के! आरबीआई से मान्यता प्राप्त प्रधानमंत्री योजना लोन। अग्रिम शुल्क ₹599 जमा करें। आज ही अंतिम अवसर: http://192.0.2.45/loan-claim.xyz',
    tag: {
      en: 'High Risk · Hindi',
      hi: 'उच्च जोखिम · हिंदी',
      hinglish: 'High Risk · Hindi',
    },
  },
  {
    id: 'english_scam',
    expectedLevel: 'high_risk',
    chipLabel: {
      en: 'English Lookalike Scam',
      hi: 'अंग्रेज़ी नकली बैंक ठगी',
      hinglish: 'English Lookalike Scam',
    },
    tag: {
      en: 'High Risk · English',
      hi: 'उच्च जोखिम · अंग्रेज़ी',
      hinglish: 'High Risk · English',
    },
    text: 'URGENT: Your guaranteed loan of Rs. 3,00,000 with no CIBIL check is ready. WhatsApp us now on +91 90000 00001 or verify KYC immediately at https://sbi-instant-loan-verify.top/apply',
  },
  {
    id: 'caution_offer',
    expectedLevel: 'caution',
    chipLabel: {
      en: 'Caution Vague Offer',
      hi: 'संदिग्ध प्री-अप्रूव्ड ऑफर',
      hinglish: 'Caution Vague Offer',
    },
    tag: {
      en: 'Caution · Shortener',
      hi: 'सावधानी · शॉर्ट लिंक',
      hinglish: 'Caution · Shortener',
    },
    text: 'Congratulations! You have a pre-approved personal loan offer waiting for you. Check your eligibility limit here: https://tinyurl.com/demo-offer-2026',
  },
  {
    id: 'safe_alert',
    expectedLevel: 'safe',
    chipLabel: {
      en: 'Safe Bank Advisory',
      hi: 'सुरक्षित बैंक चेतावनी',
      hinglish: 'Safe Bank Advisory',
    },
    tag: {
      en: 'Safe · Awareness',
      hi: 'सुरक्षित · जागरूकता',
      hinglish: 'Safe · Awareness',
    },
    text: 'Safety Alert (Demo Bank): Our bank never asks for OTP, PIN, CVV, or any upfront processing fee over SMS or WhatsApp. Stay cautious of fake instant loan offers and never share your bank credentials with unknown callers.',
  },
  {
    id: 'safe_emi',
    expectedLevel: 'safe',
    chipLabel: {
      en: 'Safe EMI Reminder',
      hi: 'सुरक्षित EMI रिमाइंडर',
      hinglish: 'Safe EMI Reminder',
    },
    tag: {
      en: 'Safe · Official HTTPS',
      hi: 'सुरक्षित · आधिकारिक HTTPS',
      hinglish: 'Safe · Official HTTPS',
    },
    text: 'Friendly Reminder: Your monthly EMI for Loan Account ending XXXX1234 is scheduled on 5th of next month. No action is needed if auto-debit is active. View schedule at https://portal.bharatdemo.bank.in/emi-schedule',
  },
];
