export type WorldwideIncident = {
  id: string;
  countryCode: string;
  country: string;
  date: string;
  place: string;
  title: string;
  category: "Demolition" | "Partial demolition" | "Destruction in conflict" | "Destruction by arson";
  summary: string;
  history?: { text: string; source?: { label: string; url: string } };
  source: { label: string; url: string };
};

const chinaSource = {
  label: "Human Rights Watch",
  url: "https://www.hrw.org/news/2023/11/22/china-mosques-shuttered-razed-altered-muslim-areas",
};

export const worldwideIncidents: readonly WorldwideIncident[] = [
  {
    id: "karim-mosque",
    countryCode: "IND",
    country: "India",
    date: "2026-11-12",
    place: "Kutubpur Sakta, Sambhal, Uttar Pradesh",
    title: "Karim Mosque demolished",
    category: "Demolition",
    summary: "Authorities demolished the mosque after officials said its committee could not produce the Waqf Board’s construction permission.",
    source: {
      label: "India Today",
      url: "https://www.indiatoday.in/india/story/uttar-pradesh-sambhal-mosque-demolition-mosque-missing-waqf-board-permission-3037729-2026-11-12",
    },
  },
  {
    id: "saharanpur-collectorate-mosque",
    countryCode: "IND",
    country: "India",
    date: "2026-09-05",
    place: "Saharanpur, Uttar Pradesh",
    title: "Saharanpur collectorate mosque demolished",
    category: "Demolition",
    summary: "The district administration demolished the mosque after proceedings over alleged occupation of government land. The mosque’s caretaker disputed whether due process had been followed.",
    source: {
      label: "The Indian Express",
      url: "https://indianexpress.com/article/cities/lucknow/uttar-pradesh-saharanpur-mosque-demolished-bulldozer-action-collectorate-10864121/",
    },
  },
  {
    id: "mussoorie-funeral-prayer-site",
    countryCode: "IND",
    country: "India",
    date: "2026-08-01",
    place: "Mussoorie, Uttarakhand",
    title: "Mussoorie mosque demolished",
    category: "Demolition",
    summary: "Authorities razed a building that residents described as a mosque long used for funeral prayers. Residents protested the demolition.",
    source: {
      label: "The Times of India",
      url: "https://timesofindia.indiatimes.com/city/dehradun/mosque-razed-as-protests-erupt-in-mussoorie/articleshow/132795440.cms",
    },
  },
  {
    id: "mohamadi-masjid",
    countryCode: "IND",
    country: "India",
    date: "2026-06-21",
    place: "Kutch, Gujarat",
    title: "Mohamadi Masjid demolished",
    category: "Demolition",
    summary: "Authorities demolished the mosque after an encroachment order. Its managing body challenged the action, and the Gujarat High Court sought a response from the district collector.",
    source: {
      label: "The Indian Express",
      url: "https://indianexpress.com/article/cities/ahmedabad/notice-reply-masjid-demolition-in-3-4-days-high-court-seeks-kutch-collectors-response-10920657/",
    },
  },
  {
    id: "raya-buzurg-mosque",
    countryCode: "IND",
    country: "India",
    date: "2026-01-04",
    place: "Raya Buzurg, Sambhal, Uttar Pradesh",
    title: "Raya Buzurg mosque demolition completed",
    category: "Demolition",
    summary: "The district administration completed the demolition in January after an initial phase in October 2025. Officials said the mosque stood on government land. Both phases are recorded as one case.",
    source: {
      label: "NDTV",
      url: "https://www.ndtv.com/india-news/in-uttar-pradesh-sambhal-crackdown-illegal-religious-structures-razed-power-theft-plugged-10327027",
    },
  },
  {
    id: "raza-e-mustafa-masjid",
    countryCode: "IND",
    country: "India",
    date: "2025-06-24",
    place: "Chandausi, Sambhal, Uttar Pradesh",
    title: "Raza-e-Mustafa Masjid demolished",
    category: "Demolition",
    summary: "Municipal authorities completed the demolition after an earlier attempt was paused at the mosque committee’s request. Officials said the building stood on municipal land.",
    source: {
      label: "Hindustan Times",
      url: "https://www.hindustantimes.com/cities/lucknow-news/mosque-razed-in-sambhal-over-illegal-construction-101750775074733.html",
    },
  },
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
    id: "prabhas-patan-mosques",
    countryCode: "IND",
    country: "India",
    date: "2024-09-28",
    place: "Prabhas Patan, Gir Somnath, Gujarat",
    title: "Mosques razed in Prabhas Patan",
    category: "Demolition",
    summary: "District authorities demolished nine Muslim religious structures, including mosques and dargahs, in a drive over alleged encroachment. This entry counts the operation once because the source reports a combined figure.",
    source: {
      label: "Hindustan Times",
      url: "https://www.hindustantimes.com/india-news/nine-shrines-demolished-during-anti-encroachment-drive-in-gujarat-101727549150666.html",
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
    history: {
      text: "An Archaeological Survey of India publication from 1922 recorded the mosque and noted repairs in 1853–54. Its original construction date was unknown.",
      source: { label: "The Indian Express", url: "https://indianexpress.com/article/cities/delhi/calling-it-illegal-dda-demolished-mosque-in-mehrauli-asi-records-listed-it-a-century-ago-9144295/" },
    },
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
    history: {
      text: "Gaza’s principal historic congregational mosque preserves traces of earlier religious buildings. Its surviving architectural history includes additions from the Mamluk period.",
      source: { label: "UNESCO World Heritage Centre", url: "https://whc.unesco.org/en/tentativelists/6955/" },
    },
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
    id: "gareeb-nawaz-masjid",
    countryCode: "IND",
    country: "India",
    date: "2021-05-17",
    place: "Ram Sanehi Ghat, Barabanki, Uttar Pradesh",
    title: "Gareeb Nawaz Masjid demolished",
    category: "Demolition",
    summary: "The district administration demolished the mosque, describing it as an illegal structure. The Uttar Pradesh Sunni Central Waqf Board disputed the action and sought restoration.",
    source: {
      label: "The Indian Express",
      url: "https://indianexpress.com/article/india/barabanki-mosque-demolition-sunni-waqf-board-to-move-hc-seek-mosque-restoration-7321011/",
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
    history: {
      text: "The mosque was founded in the late 12th century. Its leaning minaret, known as Al-Hadba, became a landmark of Mosul’s Old City.",
    },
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
    history: {
      text: "The mosque was built in the 16th century during the Ottoman period and became a landmark in Banja Luka.",
    },
    source: {
      label: "Radio Free Europe/Radio Liberty",
      url: "https://www.rferl.org/a/balkans-without-borders-banja-luka-mosque-reopened/27717823.html",
    },
  },
  {
    id: "babri-masjid",
    countryCode: "IND",
    country: "India",
    date: "1992-12-06",
    place: "Ayodhya, Uttar Pradesh",
    title: "Babri Masjid demolished",
    category: "Demolition",
    summary: "A mob demolished the mosque. In its 2019 judgment on the Ayodhya dispute, the Supreme Court condemned the destruction as a serious violation of the rule of law.",
    history: {
      text: "The mosque dates to the early Mughal period and is traditionally associated with Mir Baqi, a commander under Babur.",
    },
    source: {
      label: "Supreme Court of India",
      url: "https://api.sci.gov.in/supremecourt/2010/36350/36350_2010_1_1502_18205_Judgement_09-Nov-2019.pdf#page=914",
    },
  },
];
