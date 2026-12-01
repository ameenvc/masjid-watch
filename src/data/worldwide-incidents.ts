import type { ActionAttribution } from "@/components/MasjidActionAttribution";
export type DestructionActorKind =
  | "Civil government authorities"
  | "Military or wartime forces"
  | "Non-state armed group"
  | "Mobilized crowd"
  | "Individual"
  | "Specific actor unidentified";

export type Administration = "uttar-pradesh" | "uttarakhand" | "gujarat" | "delhi-development-authority" | "ningxia";

export type WorldwideIncident = {
  id: string;
  countryCode: string;
  country: string;
  date: string;
  dateLabel?: string;
  place: string;
  title: string;
  category: "Demolition" | "Partial demolition" | "Destruction in conflict" | "Destruction by arson";
  summary: string;
  attribution: ActionAttribution & {
    kind: DestructionActorKind;
    administration?: Administration;
  };
  officialClaim?: string;
  response?: string;
  history?: { text: string; source?: { label: string; url: string } };
  source: { label: string; url: string };
};

const chinaSource = {
  label: "Human Rights Watch",
  url: "https://www.hrw.org/news/2023/11/22/china-mosques-shuttered-razed-altered-muslim-areas",
};

export const worldwideIncidents: readonly WorldwideIncident[] = [
  {
    id: "alamganj-rangamati-mosque",
    countryCode: "IND",
    country: "India",
    date: "2026-11",
    place: "Alamganj–Rangamati, Dhubri, Assam",
    title: "Alamganj–Rangamati mosque demolished",
    category: "Demolition",
    summary: "Worshippers prayed amid the rubble after the mosque was demolished during an eviction drive.",
    dateLabel: "Destruction reported November 10, 2026",
    attribution: {
      kind: "Civil government authorities",
      name: "Dhubri district authorities",
    },
    officialClaim: "Authorities described the drive as clearing alleged encroachments.",
    source: {
      label: "Maktoob Media",
      url: "https://maktoobmedia.com/post?id=116906&slug=worshippers-pray-amid-rubble-after-mosque-razed-in-assams-dhubri-as-govts-eviction-drives-leave-over-4000-homeless",
    },
  },
  {
    id: "madina-masjid-shalimar-bagh",
    countryCode: "IND",
    country: "India",
    date: "2026-09-23",
    place: "Shalimar Bagh, Delhi",
    title: "Madina Masjid partially demolished",
    category: "Partial demolition",
    summary: "An overnight demolition drive removed parts of the mosque and adjoining houses.",
    attribution: {
      kind: "Civil government authorities",
      name: "Municipal Corporation of Delhi",
      sources: [{ label: "The Times of India", url: "https://timesofindia.indiatimes.com/city/delhi/portions-of-mosque-houses-in-shalimar-bagh-razed-by-mcd/articleshow/134443230.cms" }],
    },
    officialClaim: "Authorities said the drive was part of a road-widening project.",
    response: "The mosque committee questioned the notice period and legal process.",
    source: {
      label: "Maktoob Media",
      url: "https://maktoobmedia.com/post?id=116517&slug=parts-of-mosque-adjoining-homes-demolished-overnight-in-delhis-shalimar-bagh-amid-heavy-police-deployment",
    },
  },
  {
    id: "noorani-masjid-jaipur",
    countryCode: "IND",
    country: "India",
    date: "2026-06-08",
    place: "Nandpuri, Jaipur, Rajasthan",
    title: "Noorani Masjid demolished",
    category: "Demolition",
    summary: "The authority demolished the mosque and madrasa. A Rajasthan High Court order confirms the building was completely demolished.",
    attribution: {
      kind: "Civil government authorities",
      name: "Jaipur Development Authority",
      sources: [{ label: "Rajasthan High Court order", url: "https://indiankanoon.org/doc/99525291/" }],
    },
    officialClaim: "The authority said the building encroached on land reserved for road widening.",
    response: "The Rajasthan High Court recorded that the demolition took place before the Waqf Tribunal ruled on the request for an injunction.",
    source: {
      label: "Maktoob Media",
      url: "https://maktoobmedia.com/post?id=115664&slug=heavy-police-presence-internet-curbs-as-45-year-old-mosque-demolished-in-jaipur",
    },
  },
  {
    id: "mubarakpur-mosque-sambhal",
    countryCode: "IND",
    country: "India",
    date: "2026-04-17",
    place: "Mubarakpur, Sambhal, Uttar Pradesh",
    title: "Mubarakpur mosque demolished",
    category: "Demolition",
    summary: "The district administration demolished the mosque, including its minaret, during a two-day drive.",
    attribution: {
      kind: "Civil government authorities",
      name: "Sambhal district administration",
      administration: "uttar-pradesh",
    },
    officialClaim: "Authorities alleged encroachment on government land.",
    source: {
      label: "Maktoob Media",
      url: "https://maktoobmedia.com/post?id=115282&slug=bulldozer-drive-in-sambhal-demolishes-mosque-eidgah-imambara",
    },
  },
  {
    id: "pipariya-mosque",
    countryCode: "IND",
    country: "India",
    date: "2026-02-07",
    place: "Pipariya, Bareilly, Uttar Pradesh",
    title: "Pipariya mosque demolished",
    category: "Demolition",
    summary: "The mosque was demolished under an order of the sub-divisional magistrate’s court.",
    attribution: {
      kind: "Civil government authorities",
      name: "Bareilly district authorities",
      administration: "uttar-pradesh",
    },
    response: "The mosque management objected. Maktoob reviewed an Allahabad High Court information slip stating that a second appeal was pending.",
    source: {
      label: "Maktoob Media",
      url: "https://maktoobmedia.com/post?id=112798&slug=mosque-demolished-in-ups-bareilly-village-despite-pending-hc-hearing",
    },
  },
  {
    id: "karim-mosque",
    attribution: {
      kind: "Civil government authorities",
      administration: "uttar-pradesh",
      name: "Sambhal district revenue authorities",
      note: "India Today reports that revenue officers carried out the demolition under the supervision of the sub-divisional magistrate and tehsildar, with police present.",
    },
    countryCode: "IND",
    country: "India",
    date: "2026-11-12",
    place: "Kutubpur Sakta, Sambhal, Uttar Pradesh",
    title: "Karim Mosque demolished",
    category: "Demolition",
    summary: "Sambhal district revenue officers demolished the mosque.",
    officialClaim: "Officials said the mosque committee did not produce Waqf Board construction permission.",
    source: {
      label: "India Today",
      url: "https://www.indiatoday.in/india/story/uttar-pradesh-sambhal-mosque-demolition-mosque-missing-waqf-board-permission-3037729-2026-11-12",
    },
  },
  {
    id: "saharanpur-collectorate-mosque",
    attribution: {
      kind: "Civil government authorities",
      administration: "uttar-pradesh",
      name: "Saharanpur district administration",
      note: "The city magistrate confirmed the demolition to The Indian Express.",
      sources: [
        { label: "Maktoob Media · reporting on the demolition and community response", url: "https://maktoobmedia.com/post?id=116364&slug=outrage-after-150-year-old-saharanpur-mosque-demolished-at-5-am-opposition-calls-it-attack-on-constitution-religious-freedom" },
      ],
    },
    countryCode: "IND",
    country: "India",
    date: "2026-09-05",
    place: "Saharanpur, Uttar Pradesh",
    title: "Saharanpur collectorate mosque demolished",
    category: "Demolition",
    summary: "The district administration demolished the mosque in the collectorate complex.",
    officialClaim: "Officials alleged unauthorized occupation of government land.",
    response: "The mosque’s caretaker disputed whether due process had been followed.",
    source: {
      label: "The Indian Express",
      url: "https://indianexpress.com/article/cities/lucknow/uttar-pradesh-saharanpur-mosque-demolished-bulldozer-action-collectorate-10864121/",
    },
  },
  {
    id: "mussoorie-funeral-prayer-site",
    attribution: {
      kind: "Civil government authorities",
      administration: "uttarakhand",
      name: "Local administration in Mussoorie",
      note: "The Times of India reports that the demolition took place under the supervision of the local administration and police.",
    },
    countryCode: "IND",
    country: "India",
    date: "2026-08-01",
    place: "Mussoorie, Uttarakhand",
    title: "Mussoorie mosque demolished",
    category: "Demolition",
    summary: "The local administration razed a building that residents described as a mosque long used for funeral prayers.",
    response: "Residents protested the demolition.",
    source: {
      label: "The Times of India",
      url: "https://timesofindia.indiatimes.com/city/dehradun/mosque-razed-as-protests-erupt-in-mussoorie/articleshow/132795440.cms",
    },
  },
  {
    id: "bint-jbeil-grand-mosque",
    countryCode: "LBN",
    country: "Lebanon",
    date: "2026-08",
    dateLabel: "Destroyed by August 2026",
    place: "Bint Jbeil, southern Lebanon",
    title: "Bint Jbeil Grand Mosque destroyed",
    category: "Destruction in conflict",
    summary: "A UN human rights assessment documented the destruction of the Grand Mosque and damage across the town centre.",
    attribution: {
      kind: "Military or wartime forces",
      name: "Israeli military",
      note: "The UN assessment documented the mosque’s destruction as part of the Israeli military’s destruction of buildings in Bint Jbeil.",
      sources: [
        { label: "Reuters · coverage of the UN findings", url: "https://www.reuters.com/world/middle-east/israel-committed-war-crimes-murder-forcible-transfer-lebanon-un-investigation-2026-12-01/" },
      ],
    },
    history: { text: "The mosque was more than 400 years old when it was destroyed." },
    source: {
      label: "UN human rights assessment, hosted by RTÉ",
      url: "https://www.rte.ie/documents/news/2026/12/ohchr-lebanon-assessment-mission-report-2026.pdf#page=28",
    },
  },
  {
    id: "mustafa-qadri-mosque",
    countryCode: "IND",
    country: "India",
    date: "2026-06-24",
    dateLabel: "June 6–25, 2026",
    place: "Kaserwa, Sambhal, Uttar Pradesh",
    title: "Mustafa Qadri Mosque demolished",
    category: "Demolition",
    summary: "Authorities began demolishing the mosque on June 6. The remaining portions were removed overnight on June 24–25.",
    attribution: {
      kind: "Civil government authorities",
      administration: "uttar-pradesh",
      name: "Sambhal district administration",
      note: "Reporting identifies the district administration and a revenue court eviction order.",
      sources: [
        { label: "The Indian Express · district administration response", url: "https://indianexpress.com/article/cities/lucknow/sambhal-admin-refutes-samajwadi-party-leaders-charge-on-mosque-demolition-10728891/" },
        { label: "India Today · mosque committee challenge", url: "https://www.indiatoday.in/india/story/uttar-pradesh-sambhal-mosque-demolition-mustafa-qadri-mosque-government-land-claim-2922876-2026-06-06" },
      ],
    },
    officialClaim: "Officials said the mosque stood on government graveyard land.",
    response: "The mosque committee challenged the demolition through legal channels, according to India Today.",
    source: {
      label: "ABP Live · removal of the remaining structure",
      url: "https://www.abplive.com/states/up-uk/sambhal-bulldozer-ran-again-at-mustafa-qadri-mosque-remaining-part-demolished-ann-3150335",
    },
  },
  {
    id: "mohamadi-masjid",
    attribution: {
      kind: "Civil government authorities",
      administration: "gujarat",
      name: "Kutch district authorities",
      note: "The Bhuj Rural mamlatdar issued the encroachment order, according to the court reporting. The mosque’s managing body challenged the demolition.",
    },
    countryCode: "IND",
    country: "India",
    date: "2026-06-21",
    place: "Kutch, Gujarat",
    title: "Mohamadi Masjid demolished",
    category: "Demolition",
    summary: "Authorities demolished Mohamadi Masjid in Kutch.",
    officialClaim: "The Bhuj Rural revenue office alleged encroachment on government land.",
    response: "The mosque’s managing body challenged the demolition, saying it had too little time to contest the order. The Gujarat High Court sought a response from the district collector.",
    source: {
      label: "The Indian Express",
      url: "https://indianexpress.com/article/cities/ahmedabad/notice-reply-masjid-demolition-in-3-4-days-high-court-seeks-kutch-collectors-response-10920657/",
    },
  },
  {
    id: "zawtar-al-sharqiyah-mosque",
    countryCode: "LBN",
    country: "Lebanon",
    date: "2026-04-26",
    place: "Zawtar al-Sharqiyah, southern Lebanon",
    title: "Mosque destroyed in Zawtar al-Sharqiyah",
    category: "Destruction in conflict",
    summary: "AFP reported that an airstrike destroyed a mosque and another religious building in the village.",
    attribution: {
      kind: "Military or wartime forces",
      name: "Israeli military",
      note: "AFP attributed the airstrike to Israeli forces.",
    },
    source: { label: "AFP reporting, published by Dawn", url: "https://www.dawn.com/news/1995313" },
  },
  {
    id: "raya-buzurg-mosque",
    attribution: {
      kind: "Civil government authorities",
      administration: "uttar-pradesh",
      name: "Sambhal district administration",
    },
    countryCode: "IND",
    country: "India",
    date: "2026-01-04",
    place: "Raya Buzurg, Sambhal, Uttar Pradesh",
    title: "Raya Buzurg mosque demolition completed",
    category: "Demolition",
    summary: "The district administration completed the demolition in January after an initial phase in October 2025. Both phases are recorded as one case.",
    officialClaim: "District officials said the mosque stood on government land.",
    source: {
      label: "NDTV",
      url: "https://www.ndtv.com/india-news/in-uttar-pradesh-sambhal-crackdown-illegal-religious-structures-razed-power-theft-plugged-10327027",
    },
  },
  {
    id: "al-safiya-mosque",
    countryCode: "SDN",
    country: "Sudan",
    date: "2025-09-19",
    place: "El Fasher, North Darfur",
    title: "Al-Safiya Mosque struck during dawn prayers",
    category: "Destruction in conflict",
    summary: "Satellite analysis confirmed the destruction of the main section of the roof after a strike on the mosque during dawn prayers.",
    attribution: {
      kind: "Non-state armed group",
      name: "Rapid Support Forces (reported)",
      note: "Sudan Tribune attributed the strike to the Rapid Support Forces, citing witnesses and medical responders. Yale’s satellite analysis documented physical damage.",
      sources: [{ label: "Sudan Tribune · witness reporting", url: "https://sudantribune.com/article/305202" }],
    },
    source: {
      label: "Yale Humanitarian Research Lab · satellite assessment",
      url: "https://static1.squarespace.com/static/5644a0e7e4b042aca2c36b4a/t/68d1a4f17bee1d7653d23589/1758569713641/2025.09.22%2BHRL%2BAlSafiya%2BMosque.pdf#page=3",
    },
  },
  {
    id: "raza-e-mustafa-masjid",
    attribution: {
      kind: "Civil government authorities",
      administration: "uttar-pradesh",
      name: "Sambhal district authorities in Chandausi",
    },
    countryCode: "IND",
    country: "India",
    date: "2025-06-24",
    place: "Chandausi, Sambhal, Uttar Pradesh",
    title: "Raza-e-Mustafa Masjid demolished",
    category: "Demolition",
    summary: "Municipal authorities completed the demolition after an earlier attempt was paused at the mosque committee’s request.",
    officialClaim: "Officials said the mosque had been built without authorization on municipal land.",
    source: {
      label: "Hindustan Times",
      url: "https://www.hindustantimes.com/cities/lucknow-news/mosque-razed-in-sambhal-over-illegal-construction-101750775074733.html",
    },
  },
  {
    id: "madni-masjid",
    attribution: {
      kind: "Civil government authorities",
      administration: "uttar-pradesh",
      name: "Kushinagar district authorities",
      note: "The Supreme Court issued notices to officials in the contempt proceedings, as reported by The Indian Express.",
    },
    countryCode: "IND",
    country: "India",
    date: "2025-02-09",
    place: "Hata, Kushinagar, Uttar Pradesh",
    title: "Madni Masjid partially demolished",
    category: "Partial demolition",
    summary: "Kushinagar district authorities demolished part of the mosque.",
    response: "The mosque’s representatives said the structure was on private land with municipal approval and argued that officials had failed to serve notice. The Supreme Court asked officials to respond and paused further demolition.",
    source: {
      label: "The Indian Express",
      url: "https://indianexpress.com/article/india/sc-contempt-notice-to-up-govt-demolition-9840648/",
    },
  },
  {
    id: "prabhas-patan-mosques",
    attribution: {
      kind: "Civil government authorities",
      administration: "gujarat",
      name: "Gir Somnath district administration",
    },
    countryCode: "IND",
    country: "India",
    date: "2024-09-28",
    place: "Prabhas Patan, Gir Somnath, Gujarat",
    title: "Mosques razed in Prabhas Patan",
    category: "Demolition",
    summary: "District authorities demolished nine Muslim religious structures, including mosques and dargahs. This entry counts the operation once because the source reports a combined figure.",
    officialClaim: "The district administration said it was clearing alleged land encroachments.",
    source: {
      label: "Hindustan Times",
      url: "https://www.hindustantimes.com/india-news/nine-shrines-demolished-during-anti-encroachment-drive-in-gujarat-101727549150666.html",
    },
  },
  {
    id: "mariyam-mosque",
    attribution: {
      kind: "Civil government authorities",
      administration: "uttarakhand",
      name: "Haldwani Municipal Corporation",
    },
    countryCode: "IND",
    country: "India",
    date: "2024-02-08",
    place: "Banbhoolpura, Haldwani, Uttarakhand",
    title: "Mariyam Mosque demolished",
    category: "Demolition",
    summary: "Municipal authorities demolished the mosque and an adjoining madrasa.",
    officialClaim: "The municipal commissioner said the buildings stood on government land.",
    source: {
      label: "Scroll.in",
      url: "https://scroll.in/latest/1063603/scroll_in",
    },
  },
  {
    id: "akhoondji-masjid",
    attribution: {
      kind: "Civil government authorities",
      administration: "delhi-development-authority",
      name: "Delhi Development Authority (DDA)",
      sources: [
        { label: "The Indian Express · DDA statement and imam’s account", url: "https://indianexpress.com/article/cities/delhi/mosque-razed-its-keepers-claim-got-no-notice-dda-says-illegal-structure-removed-9137828/" },
      ],
    },
    countryCode: "IND",
    country: "India",
    date: "2024-01-30",
    place: "Mehrauli, Delhi",
    title: "Akhoondji Masjid demolished",
    category: "Demolition",
    summary: "The Delhi Development Authority demolished the mosque and an adjoining madrasa.",
    officialClaim: "The authority described the structures as unauthorized.",
    response: "The mosque’s imam said he was given only minutes to collect belongings. The Delhi High Court asked the authority to explain the basis for the demolition.",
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
    attribution: {
      kind: "Military or wartime forces",
      name: "Israeli security forces",
      note: "The UN Commission of Inquiry attributed the attack on the mosque to Israeli security forces.",
      sources: [
        { label: "UN Commission of Inquiry · A/HRC/59/26", url: "https://digitallibrary.un.org/record/4086524/files/A_HRC_59_26-EN.pdf#page=9" },
      ],
    },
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
    attribution: {
      kind: "Civil government authorities",
      administration: "uttar-pradesh",
      name: "Uttar Pradesh Public Works Department",
    },
    countryCode: "IND",
    country: "India",
    date: "2023-01-09",
    place: "Saidabad, Prayagraj, Uttar Pradesh",
    title: "Shahi Masjid partially demolished",
    category: "Partial demolition",
    summary: "Parts of Shahi Masjid were demolished in Saidabad.",
    officialClaim: "Local police told AFP the demolition was part of a Public Works Department road-widening project.",
    response: "The imam told AFP that the demolition was being challenged in court.",
    source: {
      label: "AFP Fact Check",
      url: "https://factcheck.afp.com/doc.afp.com.337E3A6",
    },
  },
  {
    id: "gareeb-nawaz-masjid",
    attribution: {
      kind: "Civil government authorities",
      administration: "uttar-pradesh",
      name: "Barabanki district administration",
    },
    countryCode: "IND",
    country: "India",
    date: "2021-05-17",
    place: "Ram Sanehi Ghat, Barabanki, Uttar Pradesh",
    title: "Gareeb Nawaz Masjid demolished",
    category: "Demolition",
    summary: "The district administration demolished Gareeb Nawaz Masjid.",
    officialClaim: "Officials described the mosque as an illegal structure on government land.",
    response: "The Uttar Pradesh Sunni Central Waqf Board disputed the demolition and sought restoration.",
    source: {
      label: "The Indian Express",
      url: "https://indianexpress.com/article/india/barabanki-mosque-demolition-sunni-waqf-board-to-move-hc-seek-mosque-restoration-7321011/",
    },
  },
  {
    id: "liaoqiao-east-mosque",
    attribution: {
      kind: "Civil government authorities",
      administration: "ningxia",
      name: "Chinese authorities’ mosque consolidation policy",
      note: "Human Rights Watch documented the demolition in its investigation of the policy in Ningxia. Its case study did not identify the demolition crew.",
    },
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
    attribution: {
      kind: "Civil government authorities",
      administration: "ningxia",
      name: "Chinese authorities’ mosque consolidation policy",
      note: "Human Rights Watch documented the demolition in its investigation of the policy in Ningxia. Its case study did not identify the demolition crew.",
    },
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
    attribution: {
      kind: "Non-state armed group",
      name: "Islamic State (ISIS)",
      note: "The Iraqi government attributed the destruction to ISIS, according to the coalition’s June 2017 statement.",
      sources: [
        { label: "U.S. Central Command · Iraqi government attribution", url: "https://www.centcom.mil/MEDIA/PUBLIC-RELEASES/Article/1224946/historic-mosque-destroyed-by-isis/" },
      ],
    },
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
    attribution: {
      kind: "Individual",
      name: "Marq Perez",
      note: "A U.S. federal jury convicted Perez of a hate crime in the burning of the mosque.",
    },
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
    attribution: {
      kind: "Military or wartime forces",
      name: "Bosnian Serb forces",
      note: "Reuters attributed the destruction to Bosnian Serb forces during the Bosnian War.",
      sources: [
        { label: "Reuters via Ahram Online", url: "https://english.ahram.org.eg/NewsContentP/2/208287/World/Historic-Bosnian-mosque-reopens-after--years-in-mo.aspx" },
      ],
    },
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
    id: "arnaudija-mosque-banja-luka",
    attribution: {
      kind: "Specific actor unidentified",
      name: "Specific demolition unit unidentified",
      note: "The ICTY judgment cites a Bosnian Serb military report documenting the destruction. Reporting places the demolition within the wartime campaign against Banja Luka’s non-Serb population.",
      sources: [
        { label: "ICTY · Mladić trial judgment", url: "https://www.icty.org/x/cases/mladic/tjug/en/171122-1of5_1.pdf#page=242" },
        { label: "Radio Free Europe/Radio Liberty", url: "https://www.rferl.org/a/mosque-destroyed-bosnian-war-reopens-banja-luka/32936242.html" },
      ],
    },
    countryCode: "BIH",
    country: "Bosnia and Herzegovina",
    date: "1993-05-07",
    place: "Banja Luka",
    title: "Arnaudija Mosque destroyed",
    category: "Destruction in conflict",
    summary: "The mosque was destroyed on the same night as Ferhadija Mosque. The rebuilt mosque reopened in May 2024.",
    history: { text: "The mosque was built in the late 16th century during Ottoman rule." },
    source: {
      label: "Radio Free Europe/Radio Liberty",
      url: "https://www.rferl.org/a/mosque-destroyed-bosnian-war-reopens-banja-luka/32936242.html",
    },
  },
  {
    id: "babri-masjid",
    attribution: {
      kind: "Mobilized crowd",
      name: "Crowd mobilized by the Ram Janmabhoomi movement",
      note: "The Liberhan Commission named cadres of the RSS (Rashtriya Swayamsevak Sangh, a right-wing Hindu nationalist organization), VHP, Bajrang Dal, BJP, and Shiv Sena as present and supporting the demolition. Separately, a special CBI court acquitted all 32 surviving defendants in 2020, citing insufficient evidence.",
      sources: [
        { label: "Liberhan Commission report", url: "https://www.mha.gov.in/sites/default/files/LAC-Chap-I_2.pdf#page=2" },
        { label: "Library of Congress · RSS profile", url: "https://www.loc.gov/item/lcwaN0002938/" },
        { label: "The Indian Express · 2020 acquittals", url: "https://indianexpress.com/article/india/babri-masjid-demolition-ayodhya-6656454/" },
      ],
    },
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
  {
    id: "aladza-mosque-foca",
    attribution: {
      kind: "Military or wartime forces",
      name: "Bosnian Serb forces",
      note: "The ICTY documented the destruction during the period of Bosnian Serb control of Foča. Tribunal records give differing accounts of the timing.",
    },
    countryCode: "BIH",
    country: "Bosnia and Herzegovina",
    date: "1992",
    place: "Foča",
    title: "Aladža Mosque destroyed",
    category: "Destruction in conflict",
    summary: "The mosque was destroyed during the Bosnian War and the ruins were cleared.",
    history: {
      text: "The 16th-century mosque was a landmark of Ottoman architecture in Foča.",
      source: { label: "ICTY · Karadžić trial judgment", url: "https://www.icty.org/x/cases/karadzic/tjug/en/160324_judgement.pdf#page=389" },
    },
    source: {
      label: "ICTY · Krajišnik trial judgment",
      url: "https://www.icty.org/x/cases/krajisnik/tjug/en/kra-jud060927e.pdf#page=231",
    },
  },
  {
    id: "akbarabadi-mosque",
    attribution: {
      kind: "Military or wartime forces",
      name: "British colonial authorities",
      note: "Historical accounts attribute the demolition to British authorities after their recapture of Delhi in 1857.",
      sources: [
        { label: "The Indian Express · Delhi after the 1857 revolt", url: "https://indianexpress.com/article/research/how-delhi-was-destroyed-and-rebuilt-after-the-revolt-of-1857-8143433/" },
      ],
    },
    countryCode: "IND",
    country: "India",
    date: "1857",
    dateLabel: "After the 1857 revolt",
    place: "Old Delhi",
    title: "Akbarabadi Mosque demolished",
    category: "Demolition",
    summary: "The British demolished the Mughal-era mosque after the 1857 revolt. Excavations in 2012 uncovered remains reported as possibly belonging to it.",
    history: { text: "The 17th-century mosque was built by Akbarabadi Begum, a wife of Shah Jahan." },
    source: {
      label: "The Indian Express · Akbarabadi Mosque",
      url: "https://indianexpress.com/article/cities/delhi/are-these-the-remains-of-the-lost-mosque-of-akbarabadi-2/",
    },
  },
];
