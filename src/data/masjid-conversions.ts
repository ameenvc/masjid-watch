import type { ActionAttribution } from "@/components/MasjidActionAttribution";
import type { MasjidPhoto } from "./masjid-archive-media";

type MasjidConversion = {
  id: string;
  country: string;
  place: string;
  name: string;
  use: string;
  context: "Conversion after conquest" | "Later conversion after conquest" | "Conversion under occupation";
  history: string;
  attribution: ActionAttribution;
  remains: string;
  source: { label: string; url: string };
  photo?: MasjidPhoto;
};

function commonsPhoto(id: string, file: string, caption: string, author: string, license: string): MasjidPhoto {
  return {
    src: `/images/masjid-archive/conversion-${id}.jpg`,
    sourceUrl: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
    caption,
    credit: `${author} · Resized`,
    license: license === "public-domain"
      ? { label: "Public domain", url: "https://creativecommons.org/publicdomain/mark/1.0/" }
      : { label: `CC ${license.replace("/", " ").toUpperCase()}`, url: `https://creativecommons.org/licenses/${license}/` },
  };
}

export const masjidConversions: readonly MasjidConversion[] = [
  {
    id: "cordoba",
    attribution: {
      name: "Castilian Crown under Ferdinand III",
      note: "UNESCO dates the installation of the cathedral to Ferdinand III’s conquest of Córdoba in 1236.",
    },
    country: "Spain",
    place: "Córdoba, Andalusia",
    name: "Great Mosque of Córdoba",
    context: "Conversion after conquest",
    use: "Catholic cathedral since 1236",
    history: "The main mosque of Umayyad Córdoba grew through successive expansions. It was dedicated to Catholic worship after Ferdinand III took the city in 1236.",
    remains: "The mosque’s columned prayer hall and mihrab survive. A cathedral nave and transept were later constructed within the building.",
    source: { label: "UNESCO World Heritage Centre", url: "https://whc.unesco.org/en/list/313/" },
    photo: commonsPhoto("cordoba", "Córdoba_-_Mezquita-Catedral_-_Interior_-_01.jpg", "Arches and columns near the mihrab in the Mosque-Cathedral of Córdoba", "Benjamin Smith", "by-sa/4.0"),
  },
  {
    id: "seville",
    attribution: {
      name: "Castilian Crown under Ferdinand III",
      note: "The mosque was adapted to Christian use following the 1248 conquest. The cathedral chapter later built the Gothic cathedral on the site.",
      sources: [
        { label: "Seville Cathedral · Historical account", url: "https://www.catedraldesevilla.es/en/the-cathedral-of-seville-the-great-construction-project-of-the-15th-century/" },
      ],
    },
    country: "Spain",
    place: "Seville, Andalusia",
    name: "Great Mosque of Seville",
    context: "Conversion after conquest",
    use: "Converted in 1248 · Later replaced by a cathedral",
    history: "Seville’s Almohad Great Mosque was converted to Christian use after the Castilian conquest in 1248. The present Gothic cathedral was built on its site in the 15th century.",
    remains: "The Giralda incorporates the former minaret, and the Patio de los Naranjos preserves the former mosque courtyard.",
    source: { label: "UNESCO World Heritage Centre", url: "https://whc.unesco.org/en/list/383/" },
    photo: commonsPhoto("seville", "Giralda_(Catedral_de_Sevilla).jpg", "The Giralda, the former mosque minaret reused as Seville Cathedral’s bell tower", "CarlosVdeHabsburgo", "by-sa/4.0"),
  },
  {
    id: "toledo",
    attribution: {
      name: "Knights Hospitaller",
      note: "The building was transferred to the order after the Castilian conquest and later consecrated as a chapel. Smarthistory distinguishes this transfer from the earlier capture of Toledo.",
    },
    country: "Spain",
    place: "Toledo, Castilla-La Mancha",
    name: "Bab al-Mardum Mosque",
    context: "Later conversion after conquest",
    use: "Later adapted as the Cristo de la Luz chapel",
    history: "The mosque was built in 999. According to Smarthistory, it continued to serve Muslims for decades after Alfonso VI took Toledo in 1085. It was later granted to the Knights Hospitaller and consecrated as a chapel in 1186.",
    remains: "The original prayer hall and its brick vaults survive beside the apse added for church use.",
    source: { label: "Smarthistory", url: "https://smarthistory.org/mosque-bab-al-mardum-toledo/" },
    photo: commonsPhoto("toledo", "Exterior_de_la_Mezquita_Cristo_de_la_Luz_(Toledo).jpg", "Exterior of the former Bab al-Mardum Mosque in Toledo", "José Luis Filpo Cabana", "by/4.0"),
  },
  {
    id: "mertola",
    attribution: {
      name: "Order of Saint James",
      note: "The University of Évora’s archaeological guide describes the consecration after the order captured Mértola in 1238.",
    },
    country: "Portugal",
    place: "Mértola, Alentejo",
    name: "Mosque of Mārtulah",
    context: "Conversion after conquest",
    use: "Parish church following the conquest of 1238",
    history: "The congregational mosque of medieval Mārtulah was consecrated to Saint Mary after the Order of Saint James took Mértola in 1238.",
    remains: "The parish church retains parts of the mosque’s structure, including its mihrab, despite later alterations.",
    source: { label: "University of Évora · Alentejo Archaeological Routes", url: "https://roteirosarqueologicosdoalentejo.uevora.pt/en/mesquita/" },
    photo: commonsPhoto("mertola", "Church_Former_Mosque_Mertola_(3921113484).jpg", "Mértola’s parish church, formerly the mosque of Mārtulah", "Jocelyn Erskine-Kellie", "by-sa/2.0"),
  },
  {
    id: "pecs",
    attribution: {
      name: "Catholic authorities following Habsburg rule",
      note: "UNESCO documents Catholic use from the 18th century after the Habsburg takeover. The Hungarian Catholic Lexicon identifies the Jesuits as receiving and converting the mosque.",
      sources: [
        { label: "Hungarian Catholic Lexicon · Pécs", url: "https://lexikon.katolikus.hu/P/P%C3%A9cs.html" },
        { label: "UNESCO World Heritage documentation", url: "https://whc.unesco.org/document/160#page=220" },
      ],
    },
    country: "Hungary",
    place: "Pécs, Baranya",
    name: "Gázi Kászim Pasha Mosque",
    context: "Later conversion after conquest",
    use: "Catholic Church of the Purification of the Blessed Virgin Mary",
    history: "Habsburg forces took Pécs in 1686, ending Ottoman rule. UNESCO’s heritage documentation records Catholic use of the former mosque from the 18th century, when it became the downtown parish church.",
    remains: "The large dome and parts of the Ottoman building survive.",
    source: { label: "UNESCO World Heritage documentation", url: "https://whc.unesco.org/document/160#page=220" },
    photo: commonsPhoto("pecs", "Pécs_Ex-Moschee_Gazi_Khassim_1.JPG", "Former Gázi Kászim Pasha Mosque in Pécs", "Zairon", "by-sa/3.0"),
  },
  {
    id: "pylos",
    attribution: {
      name: "Venetian authorities",
      note: "The Greek Ministry of Culture dates its Catholic conversion to Venetian rule. The building was later adapted for Orthodox worship.",
    },
    country: "Greece",
    place: "Pylos, Peloponnese",
    name: "Ottoman mosque at Niokastro",
    context: "Conversion under occupation",
    use: "Orthodox Church of the Transfiguration of the Saviour",
    history: "Venetian troops occupied the fortress in 1686, and the mosque became a Catholic church during Venetian rule. The building was later used to store ammunition and became an Orthodox church in the 19th century.",
    remains: "The building survives inside the fortress, retaining visible features from both periods.",
    source: { label: "Greek Ministry of Culture", url: "https://castleroute.culture.gov.gr/en/niokastro/" },
    photo: commonsPhoto("pylos", "Church_of_the_Transfiguration_of_the_Lord,_Neokastro_in_Pylos,_Guillaume-Abel_Blouet,_1831-1838.jpg", "19th-century illustration of the former Ottoman mosque at Niokastro", "Guillaume-Abel Blouet", "public-domain"),
  },
];
