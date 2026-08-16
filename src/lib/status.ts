import type { Lang, RecordStatus } from "@/lib/types";

export const statusLabel: Record<RecordStatus, { en: string; hi: string }> = {
  demolished: { en: "Demolished", hi: "गिरी हुई" },
  "demolition-underway": { en: "Demolition underway", hi: "गिराई जारी" },
  "notice-issued": { en: "Notice issued", hi: "नोटिस जारी" },
  "at-risk": { en: "At risk", hi: "खतरे में" },
  "court-stay": { en: "Court stay", hi: "न्यायालय स्थगन" },
  "legal-dispute": { en: "Legal dispute", hi: "कानूनी विवाद" },
  heritage: { en: "Historic", hi: "ऐतिहासिक" },
  protected: { en: "Protected monument", hi: "संरक्षित स्मारक" },
  active: { en: "Active", hi: "सक्रिय" },
};

export const statusHelp: Record<RecordStatus, { en: string; hi: string }> = {
  demolished: { en: "The structure is gone.", hi: "ढाँचा नहीं रहा।" },
  "demolition-underway": {
    en: "Work to bring it down has begun.",
    hi: "गिराने का कार्य शुरू हो चुका है।",
  },
  "notice-issued": {
    en: "An official notice names the building or the plot.",
    hi: "आधिकारिक नोटिस में भवन या भूखंड नामित है।",
  },
  "at-risk": {
    en: "A plan, survey, or rumour of action — not yet a notice.",
    hi: "योजना, सर्वे या कार्रवाई की चर्चा — अभी नोटिस नहीं।",
  },
  "court-stay": {
    en: "A court has restrained action for now.",
    hi: "न्यायालय ने अभी कार्रवाई रोकी है।",
  },
  heritage: {
    en: "Standing historic mosque. No major current demolition case in the public record used here.",
    hi: "खड़ी ऐतिहासिक मस्जिद। यहाँ प्रयुक्त सार्वजनिक अभिलेख में बड़ी गिराई नहीं।",
  },
  "legal-dispute": {
    en: "Title, survey, or worship arrangements are before a court. The building may still stand.",
    hi: "स्वामित्व, सर्वे या पूजा-नमाज़ की व्यवस्था न्यायालय में है। भवन खड़ा हो सकता है।",
  },
  protected: {
    en: "Listed by ASI or a state/UNESCO schedule. Conservation, not demolition, is the usual official frame.",
    hi: "एएसआई या राज्य/यूनेस्को सूची में। प्रायः संरक्षण का विषय, गिराई नहीं।",
  },
  active: {
    en: "In regular congregational use. No major current demolition case in the public record used here.",
    hi: "नियमित जमात में। यहाँ प्रयुक्त सार्वजनिक अभिलेख में बड़ी गिराई नहीं।",
  },
};

export function labelStatus(status: RecordStatus, lang: Lang) {
  return statusLabel[status][lang];
}

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Other",
];
