type DisputeSource = { label: string; url: string };

type MasjidDispute = {
  id: string;
  name: string;
  place: string;
  raisedBy: string;
  request: string;
  milestone: string;
  registrySlug?: string;
  sources: readonly DisputeSource[];
};

const caseOverview = {
  label: "The Indian Express · December 2024 case overview",
  url: "https://indianexpress.com/article/explained/explained-10-pending-suits-mosque-temple-disputes-9721868/",
};

const mediationReport = {
  label: "Hindustan Times · July 2026 mediation report",
  url: "https://www.hindustantimes.com/india-news/gyanvapi-mathura-and-sambhal-litigants-decline-supreme-courts-mediation-offer-worship-disputes-hindu-muslim-101783904897942.html",
};

export const indiaMasjidDisputes: readonly MasjidDispute[] = [
  {
    id: "gyanvapi",
    name: "Gyanvapi Mosque",
    place: "Varanasi, Uttar Pradesh",
    raisedBy: "Hindu worship petitioners, including five women who filed a 2021 suit",
    request: "They sought permission to worship images they alleged were inside the complex. Earlier litigants claimed the mosque stood on a temple site.",
    milestone: "A district court ordered an archaeological survey and later allowed Hindu worship in a cellar. Both sides declined a Supreme Court mediation invitation in July 2026.",
    registrySlug: "gyanvapi-mosque-varanasi",
    sources: [caseOverview, mediationReport],
  },
  {
    id: "shahi-idgah",
    name: "Shahi Idgah Mosque",
    place: "Mathura, Uttar Pradesh",
    raisedBy: "Hindu litigants in multiple suits filed since 2020",
    request: "Petitioners sought removal of the mosque and challenged a 1968 settlement, claiming the site as Krishna’s birthplace.",
    milestone: "The Supreme Court stayed a proposed survey in January 2024. Both sides declined a mediation invitation in July 2026.",
    registrySlug: "shahi-idgah-mathura",
    sources: [caseOverview, mediationReport],
  },
  {
    id: "sambhal",
    name: "Shahi Jama Masjid",
    place: "Sambhal, Uttar Pradesh",
    raisedBy: "Eight petitioners, including advocate Hari Shankar Jain",
    request: "They claimed the mosque stood on the remains of a Hindu temple and sought access to the site.",
    milestone: "A trial court ordered a survey in November 2024. The Supreme Court directed the trial court to pause proceedings at that stage. Both sides declined a mediation invitation in July 2026.",
    registrySlug: "shahi-jama-masjid-sambhal",
    sources: [caseOverview, mediationReport],
  },
  {
    id: "bhojshala",
    name: "Kamal Maula Mosque / Bhojshala",
    place: "Dhar, Madhya Pradesh",
    raisedBy: "Hindu Front for Justice",
    request: "The organization challenged a 2003 Archaeological Survey of India order allowing Muslim Friday prayers at the complex.",
    milestone: "In May 2026, the Madhya Pradesh High Court declared the site a temple. In July 2026, the Supreme Court declined to stay that ruling and directed an interim arrangement for Friday prayers nearby while hearing appeals.",
    registrySlug: "kamal-maula-mosque-bhojshala-dhar",
    sources: [caseOverview, { label: "The Indian Express · July 2026 Supreme Court proceedings", url: "https://indianexpress.com/article/legal-news/supreme-court-bhojshala-case-friday-namaz-alternate-space-10785824/" }],
  },
  {
    id: "atala",
    name: "Atala Mosque",
    place: "Jaunpur, Uttar Pradesh",
    raisedBy: "Swaraj Vahini Association",
    request: "The association filed suit in 2024 claiming a temple previously occupied the site. It sought possession and restrictions on access.",
    milestone: "ThePrint reported in 2026 that a Jaunpur court declined to order an Archaeological Survey of India survey in December 2024.",
    registrySlug: "atala-masjid-jaunpur",
    sources: [caseOverview, { label: "ThePrint · Review of religious-site disputes", url: "https://theprint.in/judiciary/from-gyanvapi-to-kalaburagi-dargah-pandoras-box-of-religious-site-disputes-tests-faith-and-law/2855170/" }],
  },
  {
    id: "shamsi",
    name: "Shamsi Jama Masjid",
    place: "Budaun, Uttar Pradesh",
    raisedBy: "Akhil Bharat Hindu Mahasabha",
    request: "The organization sought permission to worship, claiming a temple to Neelkanth Mahadev previously stood at the site.",
    milestone: "A survey application was reported in 2024 while the court heard arguments about whether the suit could proceed.",
    registrySlug: "jama-masjid-budaun",
    sources: [caseOverview],
  },
  {
    id: "teele-wali",
    name: "Teele Wali Masjid",
    place: "Lucknow, Uttar Pradesh",
    raisedBy: "Eight Hindu devotees who filed a 2013 suit",
    request: "They sought a survey and alleged that a temple had been demolished at the site.",
    milestone: "The Indian Express included the matter in its December 2024 review of mosque-related litigation.",
    sources: [caseOverview],
  },
  {
    id: "quwwat-ul-islam",
    name: "Quwwat-ul-Islam Mosque",
    place: "Delhi",
    raisedBy: "Civil plaintiffs who filed on behalf of Hindu deities",
    request: "The 2020 suit sought restoration of Hindu and Jain deities within the protected Qutb complex and made claims about earlier temples.",
    milestone: "A Delhi civil court dismissed the suit in 2021. The reported action was litigation over worship and restoration at the site.",
    registrySlug: "quwwat-ul-islam-mehrauli",
    sources: [caseOverview],
  },
  {
    id: "malali",
    name: "Malali Juma Masjid",
    place: "Dakshina Kannada, Karnataka",
    raisedBy: "Vishwa Hindu Parishad (VHP)",
    request: "The VHP sought a survey in a 2022 suit, claiming temple-like features were seen during renovation.",
    milestone: "The Indian Express documented the survey petition in December 2024.",
    sources: [caseOverview],
  },
];
