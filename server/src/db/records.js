import { rec, IMG } from "./record-helpers.js";
import { dummyMasjids } from "./records-dummy.js";
import { northMasjids } from "./records-north.js";
import { southMasjids } from "./records-south.js";
import { upTownMasjids } from "./records-up.js";
import { westMasjids } from "./records-west.js";

const openingMasjids = [
  rec({
    id: "MI-0001",
    slug: "jama-masjid-delhi",
    name: "Jama Masjid",
    nameHi: "जामा मस्जिद",
    city: "Old Delhi",
    cityHi: "पुरानी दिल्ली",
    district: "Central Delhi",
    state: "Delhi",
    stateHi: "दिल्ली",
    code: "DL",
    status: "active",
    yearBuilt: "1650–56",
    yearEvent: "1656",
    lat: 28.6507,
    lng: 77.2334,
    image: IMG.delhi,
    featured: true,
    summary:
      "Shah Jahan's Friday mosque of Shahjahanabad — red sandstone, white marble inlay, and a courtyard that still holds tens of thousands on Eid. In regular use; no demolition case.",
    summaryHi:
      "शाहजहाँ की शाहजहानाबाद की जुमे की मस्जिद — लाल बलुआ पत्थर, सफ़ेद संगमरमर, और ईद पर हज़ारों को समेटने वाला आँगन। नियमित उपयोग में; गिराई का मामला नहीं।",
    history:
      "Work began in 1650 and the Masjid-i-Jahan-Numa opened in 1656 above the new walled city. Three gates and two minarets of about forty metres command the skyline of Old Delhi. British troops occupied the mosque after 1857. Since Independence it has been both a prayer hall and a civic stage — Friday sermons, Eid, occasional closures, constant photography.",
    issues:
      "A living, ASI-adjacent historic mosque in regular use. Periodic security restrictions around festivals or protests are operational, not a title suit. No major current demolition or survey dispute.",
    source:
      "Public architectural history. See ASI listing for Shahjahanabad and standard monographs on Shah Jahan's Delhi.",
  }),
  rec({
    id: "MI-0002",
    slug: "mecca-masjid-hyderabad",
    name: "Mecca Masjid",
    nameHi: "मक्का मस्जिद",
    city: "Hyderabad",
    cityHi: "हैदराबाद",
    state: "Telangana",
    stateHi: "तेलंगाना",
    code: "TS",
    status: "active",
    yearBuilt: "1617–94",
    yearEvent: "2007",
    lat: 17.3605,
    lng: 78.4738,
    image: IMG.deccan,
    featured: true,
    summary:
      "One of India's largest granite mosques, begun by Muhammad Quli Qutb Shah and finished under Aurangzeb. Bricks in the central arch are said to carry soil from Mecca.",
    history:
      "Foundation around 1617; completion about 1694. Fifteen arches face the courtyard; columns are dressed granite. Asaf Jahi tombs stand beside the hall. On 18 May 2007 a bombing during Friday prayers killed worshippers in the courtyard — a wound still named in the city.",
    issues:
      "Active Friday mosque and protected historic complex. The 2007 blast is a security memory, not an open title dispute. No current demolition case.",
    source: "Qutb Shahi / Asaf Jahi public history; contemporary reporting on the 2007 Mecca Masjid bombing.",
  }),
  rec({
    id: "MI-0003",
    slug: "gyanvapi-mosque-varanasi",
    name: "Gyanvapi Mosque",
    nameHi: "ज्ञानवापी मस्जिद",
    city: "Varanasi",
    cityHi: "वाराणसी",
    state: "Uttar Pradesh",
    stateHi: "उत्तर प्रदेश",
    code: "UP",
    status: "legal-dispute",
    yearBuilt: "c. 1669–78",
    yearEvent: "2024–26",
    lat: 25.3109,
    lng: 83.0107,
    image: IMG.courtyard,
    featured: true,
    summary:
      "A 17th-century mosque adjoining the Kashi Vishwanath temple. Title and survey suits have run since 1991. The building stands; the wuzukhana area has been sealed by court order.",
    history:
      "Tradition dates the mosque to Aurangzeb's reign, c. 1669, on a site long associated with the Vishweshwar temple. The Anjuman Intezamia Masajid manages the living mosque. Hindu plaintiffs filed suits from 1991 seeking restoration of a temple. In 2022 a court-ordered survey led to the sealing of part of the ablution tank after a claimed shivling was reported. In 2023 the ASI conducted a wider scientific survey; the report was submitted to the Varanasi court.",
    issues:
      "Active legal dispute, still before the courts as of 2025–26. The Places of Worship Act, 1991 is central to the defence. A Varanasi court has allowed Hindu worship in a basement (Vyas cellar) area; the wuzukhana remains sealed. Friday prayers continue in the main hall under heavy security. This file is a status note, not a finding on title.",
    source:
      "Public court reporting 1991–2026: Varanasi district court, Allahabad High Court, Supreme Court; ASI survey coverage. Verify latest cause lists before citing as current.",
  }),
  rec({
    id: "MI-0004",
    slug: "jama-masjid-ahmedabad",
    name: "Jama Masjid",
    nameHi: "जामा मस्जिद",
    city: "Ahmedabad",
    cityHi: "अहमदाबाद",
    state: "Gujarat",
    stateHi: "गुजरात",
    code: "GJ",
    status: "protected",
    yearBuilt: "1424",
    yearEvent: "1424",
    lat: 23.0236,
    lng: 72.5873,
    image: IMG.jali,
    featured: true,
    summary:
      "Ahmad Shah I's Friday mosque in the old citadel — yellow sandstone, 260 pillars, and a courtyard that still defines the Bhadra neighbourhood.",
    history:
      "Completed in 1424 in the reign of Sultan Ahmad Shah I, founder of Ahmedabad. The mosque sits on the processional axis from Bhadra Fort to Teen Darwaza. Its pillared hypostyle hall and carved mihrab are textbook Gujarat Sultanate work. It is an ASI Monument of National Importance and remains in use for Friday prayers.",
    issues:
      "Protected monument in regular use. Conservation, not title, is the usual official concern. No major current demolition or survey suit.",
    source: "ASI Ahmedabad Circle; standard histories of the Gujarat Sultanate.",
  }),
  rec({
    id: "MI-0005",
    slug: "jama-masjid-agra",
    name: "Jama Masjid",
    nameHi: "जामा मस्जिद",
    city: "Agra",
    cityHi: "आगरा",
    state: "Uttar Pradesh",
    stateHi: "उत्तर प्रदेश",
    code: "UP",
    status: "protected",
    yearBuilt: "1648",
    yearEvent: "1648",
    lat: 27.182,
    lng: 78.016,
    image: IMG.delhi,
    featured: true,
    summary:
      "Jahanara Begum's Friday mosque facing Agra Fort — red sandstone, a wide courtyard, and no minarets of the Delhi type.",
    history:
      "Built 1643–48 by Jahanara, Shah Jahan's eldest daughter, opposite the Delhi Gate of Agra Fort. The plan is a large courtyard mosque with a red sandstone prayer hall and marble inlay. It is an ASI-protected monument and a working mosque.",
    issues:
      "Protected historic mosque. Traffic and conservation around the Fort precinct are the usual pressures. No current title suit. (Listed once; the duplicate Agra row in the source list is the same building.)",
    source: "ASI Agra Circle; monographs on Jahanara's patronage.",
  }),
  rec({
    id: "MI-0006",
    slug: "cheraman-juma-masjid",
    name: "Cheraman Juma Masjid",
    nameHi: "चेरमन जुमा मस्जिद",
    city: "Kodungallur",
    cityHi: "कोडुंगल्लूर",
    district: "Thrissur",
    state: "Kerala",
    stateHi: "केरल",
    code: "KL",
    status: "active",
    yearBuilt: "629 CE (tradition)",
    yearEvent: "629",
    lat: 10.223,
    lng: 76.194,
    image: IMG.kerala,
    featured: true,
    summary:
      "The oldest mosque in the Indian tradition — a timber-roofed Kerala hall said to have been founded in the lifetime of the Prophet.",
    history:
      "Tradition says Cheraman Perumal, a Chera king, travelled west, embraced Islam, and sent Malik bin Dinar to the Malabar coast with leave to build a mosque, usually dated 629 CE. The present building has been rebuilt more than once. It looks, at first glance, like a temple hall: sloping tile roof, laterite, a deep verandah, no north-Indian minaret.",
    issues:
      "Living mosque and heritage site. Rebuilding and tourism are the live questions, not demolition. No major current legal dispute.",
    source: "Kerala tradition and published histories of Malabar Islam; the foundation year is traditional, not an excavated date.",
  }),
  rec({
    id: "MI-0007",
    slug: "jama-masjid-srinagar",
    name: "Jama Masjid",
    nameHi: "जामा मस्जिद",
    city: "Srinagar",
    cityHi: "श्रीनगर",
    state: "Jammu and Kashmir",
    stateHi: "जम्मू और कश्मीर",
    code: "JK",
    status: "active",
    yearBuilt: "1394–1402",
    yearEvent: "1674",
    lat: 34.098,
    lng: 74.808,
    image: IMG.courtyard,
    featured: true,
    summary:
      "Sikandar Shahmiri's Friday mosque of Nowhatta — 378 wooden deodar pillars and a courtyard that is also Srinagar's political square.",
    history:
      "Begun under Sultan Sikandar in 1394 and enlarged by Zain-ul-Abidin. Rebuilt after fires, notably in the 17th century under Aurangzeb. The architecture is Kashmiri: pagoda-like roofs, timber columns, no monumental dome. It has long been a site of Friday sermons and public assembly.",
    issues:
      "Active historic mosque. Periodic security restrictions around Nowhatta are a policing question, not a demolition case. No major current title suit.",
    source: "Published histories of the Shahmiri sultanate and the Srinagar Jama Masjid.",
  }),
  rec({
    id: "MI-0008",
    slug: "quwwat-ul-islam-mehrauli",
    name: "Quwwat-ul-Islam Mosque",
    nameHi: "क़ुव्वत-उल-इस्लाम मस्जिद",
    city: "Mehrauli",
    cityHi: "महरौली",
    district: "South Delhi",
    state: "Delhi",
    stateHi: "दिल्ली",
    code: "DL",
    status: "protected",
    yearBuilt: "1192–98",
    yearEvent: "1192",
    lat: 28.5245,
    lng: 77.1855,
    image: IMG.courtyard,
    featured: true,
    summary:
      "The first congregational mosque of the Delhi Sultanate, raised beside the Qutb Minar from reused temple pillars. An ASI-protected ruin, not a living mosque.",
    history:
      "Qutb-ud-din Aibak ordered the mosque after 1192; Iltutmish and Alauddin Khalji enlarged it. The iron pillar stands in the courtyard. Sanskrit-inscribed temple columns were turned and reused — a palimpsest, not a blank slate. The screen wall of pointed arches is among the earliest Sultanate experiments in India.",
    issues:
      "ASI Monument of National Importance inside the Qutb complex (UNESCO). Not in congregational use. Conservation and visitor management only; no current demolition or title suit.",
    source: "ASI Qutb Minar complex; standard Sultanate architectural histories.",
  }),
  rec({
    id: "MI-0009",
    slug: "adhai-din-ka-jhonpra",
    name: "Adhai Din Ka Jhonpra",
    nameHi: "अढ़ाई दिन का झोंपड़ा",
    city: "Ajmer",
    cityHi: "अजमेर",
    state: "Rajasthan",
    stateHi: "राजस्थान",
    code: "RJ",
    status: "protected",
    yearBuilt: "1192–99",
    yearEvent: "1199",
    lat: 26.456,
    lng: 74.636,
    image: IMG.courtyard,
    featured: true,
    summary:
      "A mosque tradition says was raised in two and a half days — in fact a reused temple-college, its pillars still carrying earlier gods in the stone.",
    history:
      "Qutb-ud-din Aibak is credited with ordering a mosque at Ajmer after 1192; Iltutmish later enlarged the screen. The popular name is almost certainly a later joke about speed. Sanskrit inscriptions and temple pillars were turned, not erased. It stands on the road to the dargah of Moinuddin Chishti.",
    issues:
      "ASI-protected monument. Standing, conserved, not a live demolition case. Arguments about 'original use' attach to buildings like this; the stone is more careful than later slogans.",
    source: "ASI Ajmer; published epigraphy of the mosque-college.",
  }),
  rec({
    id: "MI-0010",
    slug: "shahi-idgah-mathura",
    name: "Shahi Idgah",
    nameHi: "शाही ईदगाह",
    city: "Mathura",
    cityHi: "मथुरा",
    state: "Uttar Pradesh",
    stateHi: "उत्तर प्रदेश",
    code: "UP",
    status: "legal-dispute",
    yearBuilt: "17th century",
    yearEvent: "2024–26",
    lat: 27.5039,
    lng: 77.669,
    image: IMG.marble,
    featured: true,
    summary:
      "A 17th-century idgah adjoining the Krishna Janmabhoomi complex. Multiple civil suits are pending. The structure stands; the legal cloud is the story.",
    history:
      "The Shahi Idgah is widely dated to Aurangzeb's reign. A 1968 compromise deed between the two sides is itself now under challenge. Survey applications and title suits have moved through district and high courts. In 2026 the Supreme Court pushed mediation; talks have so far been inconclusive.",
    issues:
      "Active legal dispute (Krishna Janmabhoomi–Shahi Idgah). The mosque stands. Mediation under Supreme Court encouragement continued into August 2026. This file summarises publicly reported litigation, not a finding on title.",
    source:
      "Public reporting on Allahabad High Court and Supreme Court proceedings, 1968 deed challenges, 2026 mediation notes.",
  }),
];

export const researchedMasjids = [
  ...openingMasjids,
  ...northMasjids,
  ...westMasjids,
  ...southMasjids,
  ...upTownMasjids,
  ...dummyMasjids,
];

export const featuredSlugs = researchedMasjids.filter((item) => item.featured).map((item) => item.slug);
