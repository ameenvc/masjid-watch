export type WorldwideIncident = {
  id: string;
  countryCode: string;
  country: string;
  date: string;
  place: string;
  title: string;
  category: "Violent attack" | "Arson" | "Demolition";
  summary: string;
  source: { label: string; url: string };
};

export const worldwideIncidents: readonly WorldwideIncident[] = [
  {
    id: "akhoondji-masjid",
    countryCode: "IND",
    country: "India",
    date: "2024-01-30",
    place: "Mehrauli, Delhi",
    title: "Akhoondji Masjid demolished",
    category: "Demolition",
    summary: "The Delhi Development Authority demolished the mosque. The Delhi High Court asked the authority to explain the basis for the demolition.",
    source: {
      label: "The Indian Express",
      url: "https://indianexpress.com/article/cities/delhi/explain-600-year-old-mosque-razed-hc-dda-9139550/",
    },
  },
  {
    id: "peshawar-police-lines",
    countryCode: "PAK",
    country: "Pakistan",
    date: "2023-01-30",
    place: "Peshawar",
    title: "Police Lines mosque attack",
    category: "Violent attack",
    summary: "The United Nations Security Council condemned a deadly attack at a mosque in Peshawar’s Police Lines area.",
    source: {
      label: "United Nations in Pakistan",
      url: "https://pakistan.un.org/en/217199-security-council-press-statement-terrorist-attack-peshawar-pakistan",
    },
  },
  {
    id: "kunduz-sayed-abad",
    countryCode: "AFG",
    country: "Afghanistan",
    date: "2021-10-08",
    place: "Kunduz",
    title: "Gozar-e-Sayed Abad Mosque attack",
    category: "Violent attack",
    summary: "The United Nations Security Council condemned the deadly attack on the mosque in Kunduz.",
    source: {
      label: "UN Security Council statement via Estonia’s UN Mission",
      url: "https://un.mfa.ee/un-security-council-press-statement-on-the-terrorist-attack-in-kunduz-afghanistan/",
    },
  },
  {
    id: "bayonne-mosque",
    countryCode: "FRA",
    country: "France",
    date: "2019-10-28",
    place: "Bayonne",
    title: "Shooting outside Bayonne mosque",
    category: "Violent attack",
    summary: "Two people were seriously injured in a shooting outside the mosque, according to police and local authorities.",
    source: {
      label: "Reuters via La Tribune",
      url: "https://www.latribune.fr/depeches/reuters/KBN1X71TK/un-homme-ouvre-le-feu-devant-une-mosquee-a-bayonne-deux-blesses.html",
    },
  },
  {
    id: "christchurch-mosques",
    countryCode: "NZL",
    country: "New Zealand",
    date: "2019-03-15",
    place: "Christchurch",
    title: "Christchurch mosque attacks",
    category: "Violent attack",
    summary: "Attacks on two Christchurch mosques killed 51 people. A Royal Commission investigated the events.",
    source: {
      label: "New Zealand Royal Commission of Inquiry",
      url: "https://christchurchattack.royalcommission.nz/about-the-inquiry",
    },
  },
  {
    id: "al-rawdah-mosque",
    countryCode: "EGY",
    country: "Egypt",
    date: "2017-11-24",
    place: "North Sinai",
    title: "Al-Rawdah Mosque attack",
    category: "Violent attack",
    summary: "An attack on Al-Rawdah Mosque during Friday prayers killed and injured worshippers. The United Nations condemned the attack.",
    source: {
      label: "United Nations Africa Renewal",
      url: "https://africarenewal.un.org/en/magazine/egypt-un-chief-and-security-council-condemn-attack-sinai-mosque",
    },
  },
  {
    id: "dar-al-farooq",
    countryCode: "USA",
    country: "United States",
    date: "2017-08-05",
    place: "Bloomington, Minnesota",
    title: "Dar al-Farooq Islamic Center bombing",
    category: "Violent attack",
    summary: "A federal prosecution led to a conviction in the bombing of the Dar al-Farooq Islamic Center.",
    source: {
      label: "U.S. Department of Justice",
      url: "https://www.justice.gov/archives/opa/pr/dar-al-farooq-mosque-bomber-sentenced-53-years-prison",
    },
  },
  {
    id: "quebec-islamic-cultural-centre",
    countryCode: "CAN",
    country: "Canada",
    date: "2017-01-29",
    place: "Québec City",
    title: "Islamic Cultural Centre of Québec City shooting",
    category: "Violent attack",
    summary: "A shooting during evening prayers killed six people and injured others.",
    source: {
      label: "Department of Justice Canada",
      url: "https://www.justice.gc.ca/eng/rp-pr/jr/rmvcwwhl-rvmccqnaaj/results-resultats.html?wbdisable=true",
    },
  },
  {
    id: "victoria-islamic-center",
    countryCode: "USA",
    country: "United States",
    date: "2017-01-28",
    place: "Victoria, Texas",
    title: "Victoria Islamic Center arson",
    category: "Arson",
    summary: "A federal jury found the man who burned down the mosque guilty of a hate crime.",
    source: {
      label: "U.S. Department of Justice",
      url: "https://www.justice.gov/archives/opa/pr/texas-man-sentenced-almost-25-years-hate-crime-burning-down-mosque-victoria-texas",
    },
  },
  {
    id: "qatif-imam-ali",
    countryCode: "SAU",
    country: "Saudi Arabia",
    date: "2015-05-22",
    place: "Qatif Governorate",
    title: "Imam Ali Mosque attack",
    category: "Violent attack",
    summary: "A deadly attack struck the Shia mosque during Friday prayers. The United Nations Security Council condemned the attack.",
    source: {
      label: "United Nations Yearbook",
      url: "https://www.un.org/sites/un2.un.org/files/webform/unyb_2015_03_chapter_ps_i_international_peace_security_vs_rbb_0.pdf#page=21",
    },
  },
];
