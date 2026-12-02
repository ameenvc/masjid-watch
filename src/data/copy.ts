import type { Lang } from "@/lib/types";

export const announcement = {
  en: "A public record of India's masjids — demolished, under notice, at risk, and still standing. Memory is also a civic duty.",
  hi: "भारत की मस्जिदों का सार्वजनिक अभिलेख — गिरी हुई, नोटिस के अधीन, खतरे में, और अब भी खड़ी। स्मृति भी एक नागरिक कर्तव्य है।",
};

export const tickerLines = {
  en: [
    "Archive · Volume 1, Edition 1",
    "Filed under: Heritage & Memory",
    "Independent civic record. Funded by no ministry.",
    "HQ: Wherever the record still exists",
    "Now accepting field notes, photographs, and citations",
  ],
  hi: [
    "अभिलेख · खंड 1, अंक 1",
    "वर्गीकरण: विरासत और स्मृति",
    "स्वतंत्र नागरिक अभिलेख। किसी मंत्रालय से निधि नहीं।",
    "मुख्यालय: जहाँ अभिलेख अभी बचा है",
    "क्षेत्रीय नोट, छायाचित्र और स्रोत आमंत्रित हैं",
  ],
};

export const sloganLines = {
  en: [
    "What is erased from the map",
    "Should not be erased from memory",
    "Record · Remember · Remain",
    "A dome is also a document",
  ],
  hi: [
    "जो नक्शे से मिट जाए",
    "स्मृति से न मिटे",
    "दर्ज करो · याद रखो · बने रहो",
    "गुंबद भी एक दस्तावेज़ है",
  ],
};

export const breakingLines = {
  en: [
    "RECORD · New notice logged in Sitapur district",
    "COURT · Stay continues on Qazi Mohalla Masjid",
    "HERITAGE · Cheraman Juma story added to the archive",
    "FIELD · Three community submissions under review",
    "NOTE · Prototype data is illustrative unless marked otherwise",
  ],
  hi: [
    "अभिलेख · सीतापुर जिले में नया नोटिस दर्ज",
    "न्यायालय · काज़ी मोहल्ला मस्जिद पर रोक जारी",
    "विरासत · चेरमन जुमा की कहानी अभिलेख में जोड़ी गई",
    "क्षेत्र · तीन सामुदायिक प्रविष्टियाँ समीक्षा में",
    "टिप्पणी · प्रोटोटाइप डेटा उदाहरण है जब तक अन्यथा न लिखा हो",
  ],
};

export const nav = {
  en: {
    home: "Home",
    registry: "Registry",
    worldwide: "Worldwide",
    heritage: "Heritage",
    submit: "Submit",
    voice: "Voice",
    about: "About",
    legal: "Legal",
    more: "More",
  },
  hi: {
    home: "मुखपृष्ठ",
    registry: "पंजी",
    worldwide: "विश्वभर",
    heritage: "विरासत",
    submit: "जमा करें",
    voice: "आवाज़",
    about: "परिचय",
    legal: "कानूनी",
    more: "और",
  },
};

export const disclaimer = {
  en: {
    label: "Disclaimer",
    body: "Independent civic archive — a community documentation project for India's masjids. Not a government portal. Sample records are marked. Always verify with court papers and local reporting.",
    chips: ["Independent archive", "Not a government site", "Verify every record"],
    full: "Full notice",
    method: "How we record",
    legal: "Legal & method",
  },
  hi: {
    label: "अस्वीकरण",
    body: "स्वतंत्र नागरिक अभिलेख — भारत की मस्जिदों के लिए सामुदायिक दस्तावेज़ीकरण। सरकारी पोर्टल नहीं। नमूना प्रविष्टियाँ चिह्नित हैं। न्यायालय और स्थानीय रिपोर्ट से सत्यापित करें।",
    chips: ["स्वतंत्र अभिलेख", "सरकारी साइट नहीं", "हर प्रविष्टि जाँचें"],
    full: "पूर्ण सूचना",
    method: "कैसे दर्ज करते हैं",
    legal: "कानून और विधि",
  },
};

export function t<T extends Record<Lang, unknown>>(dict: T, lang: Lang): T[Lang] {
  return dict[lang];
}
