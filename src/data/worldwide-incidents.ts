export type WorldwideIncident = {
  id: string;
  countryCode: string;
  country: string;
  date: string;
  place: string;
  title: string;
  category: "Demolition" | "Partial demolition" | "Destruction in conflict" | "Destruction by arson";
  summary: string;
  source: { label: string; url: string };
};

const chinaSource = {
  label: "Human Rights Watch",
  url: "https://www.hrw.org/news/2023/11/22/china-mosques-shuttered-razed-altered-muslim-areas",
};

export const worldwideIncidents: readonly WorldwideIncident[] = [
  {
    id: "madni-masjid",
    countryCode: "IND",
    country: "India",
    date: "2025-02-09",
    place: "Hata, Kushinagar, Uttar Pradesh",
    title: "Madni Masjid partially demolished",
    category: "Partial demolition",
    summary: "Local authorities demolished part of the mosque after allegations of encroachment. The Supreme Court later issued a notice to officials and paused further demolition at the site.",
    source: {
      label: "The Indian Express",
      url: "https://indianexpress.com/article/india/sc-contempt-notice-to-up-govt-demolition-9840648/",
    },
  },
  {
    id: "mariyam-mosque",
    countryCode: "IND",
    country: "India",
    date: "2024-02-08",
    place: "Banbhoolpura, Haldwani, Uttarakhand",
    title: "Mariyam Mosque demolished",
    category: "Demolition",
    summary: "Municipal authorities demolished the mosque and an adjoining madrasa in a drive targeting what authorities described as encroachment on government land.",
    source: {
      label: "Scroll.in",
      url: "https://scroll.in/latest/1063603/scroll_in",
    },
  },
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
    id: "great-omari-mosque",
    countryCode: "PSX",
    country: "Palestine",
    date: "2023-12-08",
    place: "Gaza City, Gaza Strip",
    title: "Great Omari Mosque heavily damaged",
    category: "Destruction in conflict",
    summary: "Images published in December 2023 showed extensive destruction at the historic mosque during the war in Gaza.",
    source: {
      label: "Al Jazeera",
      url: "https://www.aljazeera.com/amp/news/2023/12/8/hamas-says-gaza-mosque-destroyed-urges-unesco-to-save-heritage",
    },
  },
  {
    id: "shahi-masjid-saidabad",
    countryCode: "IND",
    country: "India",
    date: "2023-01-09",
    place: "Saidabad, Prayagraj, Uttar Pradesh",
    title: "Shahi Masjid partially demolished",
    category: "Partial demolition",
    summary: "Parts of the mosque were taken down for a road-widening project, according to its imam and local police.",
    source: {
      label: "AFP Fact Check",
      url: "https://factcheck.afp.com/doc.afp.com.337E3A6",
    },
  },
  {
    id: "liaoqiao-east-mosque",
    countryCode: "CHN",
    country: "China",
    date: "2021-01",
    place: "Liaoqiao, Ningxia",
    title: "Liaoqiao East Mosque prayer hall demolished",
    category: "Partial demolition",
    summary: "Satellite imagery reviewed by Human Rights Watch showed that the mosque’s main hall had been demolished by January 2021. Its minarets had already been removed.",
    source: chinaSource,
  },
  {
    id: "liaoqiao-central-mosque",
    countryCode: "CHN",
    country: "China",
    date: "2020-08",
    place: "Liaoqiao, Ningxia",
    title: "Central Liaoqiao mosque prayer hall demolished",
    category: "Partial demolition",
    summary: "Human Rights Watch documented the removal of minarets and demolition of the main hall of a mosque in central Liaoqiao. The report did not identify the mosque by name.",
    source: chinaSource,
  },
  {
    id: "al-nouri-mosque",
    countryCode: "IRQ",
    country: "Iraq",
    date: "2017-06-21",
    place: "Mosul",
    title: "Al-Nouri Mosque and minaret destroyed",
    category: "Destruction in conflict",
    summary: "The mosque and its historic minaret were destroyed during the battle for Mosul. UNESCO later worked with Iraqi partners to rebuild them.",
    source: {
      label: "UNESCO",
      url: "https://www.unesco.org/en/articles/historic-prayer-rooms-discovered-al-nouri-mosque-mosul",
    },
  },
  {
    id: "victoria-islamic-center",
    countryCode: "USA",
    country: "United States",
    date: "2017-01-28",
    place: "Victoria, Texas",
    title: "Victoria Islamic Center arson",
    category: "Destruction by arson",
    summary: "A federal jury found the man who burned down the mosque guilty of a hate crime.",
    source: {
      label: "U.S. Department of Justice",
      url: "https://www.justice.gov/archives/opa/pr/texas-man-sentenced-almost-25-years-hate-crime-burning-down-mosque-victoria-texas",
    },
  },
  {
    id: "ferhadija-mosque",
    countryCode: "BIH",
    country: "Bosnia and Herzegovina",
    date: "1993-05-07",
    place: "Banja Luka",
    title: "Ferhadija Mosque destroyed",
    category: "Destruction in conflict",
    summary: "The historic mosque was destroyed during the Bosnian War. It was rebuilt and reopened in 2016.",
    source: {
      label: "Radio Free Europe/Radio Liberty",
      url: "https://www.rferl.org/a/balkans-without-borders-banja-luka-mosque-reopened/27717823.html",
    },
  },
];
