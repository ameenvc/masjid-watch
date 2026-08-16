import type { NewsItem } from "@/lib/types";

export const newsItems: NewsItem[] = [
  {
    id: "N-01",
    kind: "dispatch",
    title: {
      en: "How to read a demolition notice without panicking — or looking away",
      hi: "गिराई का नोटिस बिना घबराए — और बिना मुँह फेरे — कैसे पढ़ें",
    },
    date: "12 Aug 2026",
    href: "/about#method",
    excerpt: {
      en: "A field checklist: date stamp, issuing office, plot number, and whether the building is named or only the land.",
      hi: "क्षेत्र जाँच-सूची: तिथि, जारीकर्ता कार्यालय, खसरा, और भवन नामित है या केवल भूमि।",
    },
  },
  {
    id: "N-02",
    kind: "dispatch",
    title: {
      en: "Sitapur notice, thirty days: what the dummy file is teaching us",
      hi: "सीतापुर नोटिस, तीस दिन: काल्पनिक फ़ाइल हमें क्या सिखा रही है",
    },
    date: "8 Aug 2026",
    href: "/registry/qadeem-mohalla-masjid-sitapur",
    excerpt: {
      en: "A walkthrough of the prototype record we use to train volunteers.",
      hi: "स्वयंसेवकों को प्रशिक्षित करने वाली प्रोटोटाइप प्रविष्टि की सैर।",
    },
  },
  {
    id: "N-03",
    kind: "dispatch",
    title: {
      en: "Court stays are not endings. They are breathing room.",
      hi: "न्यायालय स्थगन अंत नहीं। साँस लेने की जगह है।",
    },
    date: "2 Aug 2026",
    href: "/registry?status=court-stay",
    excerpt: {
      en: "Why a stay must be scanned, dated, and followed to the next listing.",
      hi: "स्थगन को स्कैन, दिनांकित और अगली पेशी तक क्यों देखना चाहिए।",
    },
  },
  {
    id: "N-04",
    kind: "essay",
    title: {
      en: "A dome is also a document",
      hi: "गुंबद भी एक दस्तावेज़ है",
    },
    date: "28 Jul 2026",
    href: "/heritage/cheraman-juma-masjid",
    excerpt: {
      en: "On timber roofs, reused pillars, and why the oldest mosque in the tradition looks like a neighbour.",
      hi: "लकड़ी की छतों, पुनः प्रयुक्त स्तंभों, और परंपरा की सबसे पुरानी मस्जिद पड़ोसी क्यों लगती है।",
    },
  },
  {
    id: "N-05",
    kind: "essay",
    title: {
      en: "The buildings that never got a monograph",
      hi: "वे भवन जिनकी कभी मोनोग्राफ नहीं बनी",
    },
    date: "19 Jul 2026",
    href: "/heritage",
    excerpt: {
      en: "Famous Friday mosques have books. Lane mosques have rumours. This archive is for the second kind.",
      hi: "प्रसिद्ध जुमे की मस्जिदों की किताबें हैं। गली की मस्जिदों की अफ़वाहें। यह अभिलेख दूसरी तरह के लिए है।",
    },
  },
  {
    id: "N-06",
    kind: "essay",
    title: {
      en: "Women who commissioned mosques",
      hi: "वे महिलाएँ जिन्होंने मस्जिदें बनवाईं",
    },
    date: "9 Jul 2026",
    href: "/heritage/taj-ul-masajid-bhopal",
    excerpt: {
      en: "From Bhopal's Taj-ul-Masajid to the quieter patronage that never made the textbook.",
      hi: "भोपाल की ताज-उल-मसाजिद से उस शांत संरक्षण तक जो पाठ्यपुस्तक में नहीं आया।",
    },
  },
];
