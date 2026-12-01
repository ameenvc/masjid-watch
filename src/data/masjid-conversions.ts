import type { MasjidPhoto } from "./masjid-archive-media";

type MasjidConversion = {
  id: string;
  country: string;
  place: string;
  name: string;
  use: string;
  history: string;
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
    country: "Spain",
    place: "Córdoba, Andalusia",
    name: "Great Mosque of Córdoba",
    use: "Catholic cathedral since 1236",
    history: "The main mosque of Umayyad Córdoba grew through successive expansions. It was dedicated to Catholic worship after Ferdinand III took the city in 1236.",
    remains: "The mosque’s columned prayer hall and mihrab survive. A cathedral nave and transept were later constructed within the building.",
    source: { label: "UNESCO World Heritage Centre", url: "https://whc.unesco.org/en/list/313/" },
    photo: commonsPhoto("cordoba", "Córdoba_-_Mezquita-Catedral_-_Interior_-_01.jpg", "Arches and columns near the mihrab in the Mosque-Cathedral of Córdoba", "Benjamin Smith", "by-sa/4.0"),
  },
  {
    id: "seville",
    country: "Spain",
    place: "Seville, Andalusia",
    name: "Great Mosque of Seville",
    use: "Converted in 1248 · Later replaced by a cathedral",
    history: "Seville’s Almohad Great Mosque was converted to Christian use after the Castilian conquest in 1248. The present Gothic cathedral was built on its site in the 15th century.",
    remains: "The Giralda incorporates the former minaret, and the Patio de los Naranjos preserves the former mosque courtyard.",
    source: { label: "UNESCO World Heritage Centre", url: "https://whc.unesco.org/en/list/383/" },
    photo: commonsPhoto("seville", "Giralda_(Catedral_de_Sevilla).jpg", "The Giralda, the former mosque minaret reused as Seville Cathedral’s bell tower", "CarlosVdeHabsburgo", "by-sa/4.0"),
  },
  {
    id: "toledo",
    country: "Spain",
    place: "Toledo, Castilla-La Mancha",
    name: "Bab al-Mardum Mosque",
    use: "Later adapted as the Cristo de la Luz chapel",
    history: "Built in 999 during the Caliphate of Córdoba, the mosque was later converted into a Christian chapel.",
    remains: "The original prayer hall and its brick vaults survive beside the apse added for church use.",
    source: { label: "Spain’s official tourism portal", url: "https://www.spain.info/en/places-of-interest/mezquita-cristo-luz/" },
    photo: commonsPhoto("toledo", "Exterior_de_la_Mezquita_Cristo_de_la_Luz_(Toledo).jpg", "Exterior of the former Bab al-Mardum Mosque in Toledo", "José Luis Filpo Cabana", "by/4.0"),
  },
  {
    id: "mertola",
    country: "Portugal",
    place: "Mértola, Alentejo",
    name: "Mosque of Mārtulah",
    use: "Parish church following the conquest of 1238",
    history: "The congregational mosque of medieval Mārtulah was consecrated to Saint Mary after the Order of Saint James took Mértola in 1238.",
    remains: "The parish church retains parts of the mosque’s structure, including its mihrab, despite later alterations.",
    source: { label: "University of Évora · Alentejo Archaeological Routes", url: "https://roteirosarqueologicosdoalentejo.uevora.pt/en/mesquita/" },
    photo: commonsPhoto("mertola", "Church_Former_Mosque_Mertola_(3921113484).jpg", "Mértola’s parish church, formerly the mosque of Mārtulah", "Jocelyn Erskine-Kellie", "by-sa/2.0"),
  },
  {
    id: "pecs",
    country: "Hungary",
    place: "Pécs, Baranya",
    name: "Gázi Kászim Pasha Mosque",
    use: "Catholic Church of the Purification of the Blessed Virgin Mary",
    history: "The mosque was built during Ottoman rule. It was adapted for Catholic worship after the Ottoman period and now serves as the downtown parish church.",
    remains: "The large dome and parts of the Ottoman building survive.",
    source: { label: "Diocese of Pécs", url: "https://pecsipuspokseg.hu/en/sights/dzsami-en/" },
    photo: commonsPhoto("pecs", "Pécs_Ex-Moschee_Gazi_Khassim_1.JPG", "Former Gázi Kászim Pasha Mosque in Pécs", "Zairon", "by-sa/3.0"),
  },
  {
    id: "pylos",
    country: "Greece",
    place: "Pylos, Peloponnese",
    name: "Ottoman mosque at Niokastro",
    use: "Orthodox Church of the Transfiguration of the Saviour",
    history: "The mosque served the Ottoman fortress at Pylos and was later adapted as an Orthodox church.",
    remains: "The building survives inside the fortress, retaining visible features from both periods.",
    source: { label: "Greek National Tourism Organisation", url: "https://www.visitgreece.gr/en/experiences/culture/archaeological-sites-monuments/niokastro" },
    photo: commonsPhoto("pylos", "Church_of_the_Transfiguration_of_the_Lord,_Neokastro_in_Pylos,_Guillaume-Abel_Blouet,_1831-1838.jpg", "19th-century illustration of the former Ottoman mosque at Niokastro", "Guillaume-Abel Blouet", "public-domain"),
  },
];
