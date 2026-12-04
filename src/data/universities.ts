import type { FAQ } from "./faqs";

/**
 * HOW TO ADD A UNIVERSITY
 * 1. Copy one of the objects in the `universities` array below.
 * 2. Give it a unique `slug` (used in the URL: /universities/<slug>).
 * 3. Set `country` to a slug from src/data/countries.ts and `courses[].course`
 *    to slugs from src/data/courses.ts.
 * 4. Put photos in public/images/ and list them in `images` (or leave `images`
 *    empty to get a gradient placeholder).
 * 5. Fees are in USD. Use `null` when not confirmed; the site shows "To be confirmed".
 * The detail page, filters, sitemap, compare tool and cost calculator pick it up automatically.
 */

export type UniversityCourse = {
  course: string; // slug from courses.ts
  durationYears: number;
  /** Tuition per year in USD; null = to be confirmed. */
  tuitionPerYearUSD: number | null;
};

export type University = {
  slug: string;
  name: string;
  shortName: string;
  city: string;
  country: string; // slug from countries.ts
  established?: number;
  type: string;
  featured?: boolean;
  /** Placeholder partner: details and fees still to be confirmed by Royal Med Global. */
  placeholder?: boolean;
  badges: string[];
  /** First image is used on cards. Empty = gradient placeholder artwork. */
  images: { src: string; alt: string }[];
  /** True when images[0] shows the city (or a generic photo), not this campus. */
  imageIsIllustrative?: boolean;
  summary: string;
  overview: string[];
  highlights: string[];
  recognition: string[];
  courses: UniversityCourse[];
  /**
   * Per-year / per-trip living costs in USD used by the cost calculator.
   * null = to be confirmed.
   */
  living: {
    hostelPerYearUSD: number | null;
    messPerYearUSD: number | null;
    visaInsurancePerYearUSD: number | null;
    flightPerTripUSD: number | null;
  };
  hiddenCosts: { item: string; amount: string; frequency: string }[];
  quickFacts: { label: string; value: string }[];
  eligibility: string[];
  documents: string[];
  admissionSteps: { title: string; text: string }[];
  campus: { title: string; text: string }[];
  hostel: string[];
  fmge: string[];
  myths: { myth: string; fact: string }[];
  faqs: FAQ[];
};

const standardDocuments = [
  "Passport (valid for at least 18 months)",
  "Class 10 marksheet and certificate",
  "Class 12 marksheet and certificate",
  "NEET-UG scorecard / admit card",
  "Birth certificate",
  "12 passport-size photographs (white background)",
  "Medical fitness certificate and HIV test report",
  "Bank statement / sponsor financial documents (if requested)",
];

const standardEligibility = [
  "NEET-UG qualified (valid score as per NMC rules)",
  "Class 12 with Physics, Chemistry, Biology and English",
  "Minimum 50% in PCB for General/EWS, 40% for SC/ST/OBC, 45% for PwD-General",
  "Age 17 years or more on or before 31 December of the admission year",
];

const standardSteps = [
  { title: "Free counselling", text: "Share your NEET score, budget and preferences. We shortlist suitable universities." },
  { title: "Apply", text: "Submit scanned documents. We file the application with the university." },
  { title: "Admission letter", text: "Receive the official admission/invitation letter, usually within 1–2 weeks." },
  { title: "Fee & documents", text: "Pay the first-year fee to the university's official account; we complete translation and apostille." },
  { title: "Visa", text: "We prepare and track your student visa application." },
  { title: "Fly & settle", text: "Group departure, airport pickup, hostel check-in and local registration with our team." },
];

const placeholderLiving = {
  hostelPerYearUSD: null,
  messPerYearUSD: null,
  visaInsurancePerYearUSD: null,
  flightPerTripUSD: null,
};

function placeholderUniversity(p: {
  slug: string;
  name: string;
  shortName: string;
  city: string;
  country: string;
  duration: number;
  summary: string;
  /** City or generic photo, never presented as the campus. */
  photo: { src: string; alt: string };
}): University {
  return {
    slug: p.slug,
    name: p.name,
    shortName: p.shortName,
    city: p.city,
    country: p.country,
    type: "Medical university",
    placeholder: true,
    badges: ["Fees to be confirmed"],
    images: [p.photo],
    imageIsIllustrative: true,
    summary: p.summary,
    overview: [
      p.summary,
      "Royal Med Global is currently verifying this university's latest fee structure, NMC compliance of its English-medium programme, and hostel arrangements for Indian students. Speak to a counsellor for up-to-date details before applying.",
    ],
    highlights: ["English-medium programme (to be confirmed)", "Hostel for international students", "Clinical training in affiliated hospitals"],
    recognition: ["Recognition and NMC-compliance details to be confirmed"],
    courses: [{ course: "mbbs", durationYears: p.duration, tuitionPerYearUSD: null }],
    living: placeholderLiving,
    hiddenCosts: [
      { item: "Visa, medical insurance & registration", amount: "To be confirmed", frequency: "Per year" },
      { item: "Document translation & apostille", amount: "To be confirmed", frequency: "One-time" },
      { item: "Flights (India ⇄ campus)", amount: "To be confirmed", frequency: "Per trip" },
    ],
    quickFacts: [
      { label: "Location", value: p.city },
      { label: "Course duration", value: `${p.duration} years` },
      { label: "Medium", value: "English (to be confirmed)" },
      { label: "Tuition", value: "To be confirmed" },
    ],
    eligibility: standardEligibility,
    documents: standardDocuments,
    admissionSteps: standardSteps,
    campus: [{ title: "Campus", text: "Campus details will be added once verified by our team." }],
    hostel: ["Hostel details to be confirmed."],
    fmge: [
      "Students from NMC-compliant programmes can appear for FMGE (and NExT once notified). Contact us for the latest outcomes data for this university.",
    ],
    myths: [],
    faqs: [
      { q: "Why are fees marked 'to be confirmed'?", a: "We only publish fees we have verified directly with the university for the current intake. Call or WhatsApp us for the latest figures." },
    ],
  };
}

export const universities: University[] = [
  {
    slug: "bukhara-innovative-education-and-medical-university",
    name: "Bukhara Innovative Education and Medical University",
    shortName: "BITU",
    city: "Bukhara",
    country: "uzbekistan",
    type: "Private medical university (government licensed)",
    featured: true,
    badges: ["NMC recognised", "WHO listed", "No IELTS"],
    images: [
      { src: "/images/hero-campus.jpg", alt: "BITU main campus building in Bukhara" },
      { src: "/images/campus-gate.jpg", alt: "BITU campus entrance gate" },
      { src: "/images/hospital.jpg", alt: "BITU teaching hospital" },
      { src: "/images/library-1.jpg", alt: "University library reading hall" },
      { src: "/images/lab-anatomy.jpg", alt: "Anatomy laboratory" },
      { src: "/images/lab-dentistry.jpg", alt: "Dentistry simulation lab" },
      { src: "/images/classroom.jpg", alt: "Lecture classroom" },
      { src: "/images/it-room.jpg", alt: "Computer and IT room" },
      { src: "/images/sports-hall.jpg", alt: "Indoor sports hall" },
      { src: "/images/gym.jpg", alt: "Student gym" },
      { src: "/images/stadium.jpg", alt: "Outdoor stadium" },
      { src: "/images/canteen.jpg", alt: "Student canteen" },
      { src: "/images/bukhara-city.jpg", alt: "Historic city of Bukhara" },
    ],
    summary:
      "A government-licensed medical university in the historic city of Bukhara, offering a 100% English-medium MBBS with its own teaching hospital and Indian-qualified faculty.",
    overview: [
      "Bukhara Innovative Education and Medical University (BITU) is a government-licensed university in Bukhara, Uzbekistan, focused on medicine and health sciences. Its MBBS programme is taught entirely in English and is designed for international students, including a large and growing group from India.",
      "Students learn in modern lecture halls, anatomy and dentistry labs, and a well-stocked library, then move into clinical training at the university's own teaching hospital and a network of more than 36 affiliated hospitals. Indian-qualified faculty members help students align their preparation with the Indian licensing exam from the early years.",
      "Bukhara itself is a UNESCO-listed old city that is calm, safe and affordable, with a climate and food culture many Indian students find easy to adapt to.",
    ],
    highlights: [
      "Government licensed, WHO listed, NMC recognised",
      "100% English-medium teaching",
      "No IELTS / TOEFL required",
      "Own teaching hospital + 36+ affiliated hospitals",
      "Indian-qualified faculty",
      "Indian mess and separate hostels",
    ],
    recognition: [
      "Licensed by the Government of Uzbekistan",
      "Listed in the World Directory of Medical Schools (WHO/WDOMS)",
      "MBBS programme structured to meet NMC FMGL Regulations 2021",
    ],
    // TODO(client): the current royalmedglobal.in site shows a 6-year MBBS total of
    // USD 14,400, but 6 × USD 2,900 = USD 17,400. This site always computes totals
    // from the yearly fee below. Please confirm the correct yearly fee / total.
    courses: [
      { course: "mbbs", durationYears: 6, tuitionPerYearUSD: 2900 },
      { course: "bds", durationYears: 5, tuitionPerYearUSD: null },
      { course: "pharmacy", durationYears: 5, tuitionPerYearUSD: null },
      { course: "pediatrics", durationYears: 6, tuitionPerYearUSD: null },
      { course: "psychology", durationYears: 4, tuitionPerYearUSD: null },
    ],
    // TODO(client): the hostel, mess, visa/insurance and flight figures below are
    // indicative ESTIMATES used by the cost calculator. Replace with confirmed amounts.
    living: {
      hostelPerYearUSD: 1000,
      messPerYearUSD: 1200,
      visaInsurancePerYearUSD: 300,
      flightPerTripUSD: 300,
    },
    hiddenCosts: [
      { item: "Hostel (shared room)", amount: "≈ USD 1,000", frequency: "Per year (estimate)" },
      { item: "Indian mess (3 meals)", amount: "≈ USD 100", frequency: "Per month (estimate)" },
      { item: "Visa extension, medical insurance & registration", amount: "≈ USD 300", frequency: "Per year (estimate)" },
      { item: "Document translation, notary & apostille", amount: "≈ ₹15,000 – 25,000", frequency: "One-time" },
      { item: "Flights Delhi ⇄ Tashkent/Bukhara", amount: "≈ ₹22,000 – 30,000", frequency: "Per one-way trip" },
      { item: "Books, uniform & stationery", amount: "≈ USD 100 – 150", frequency: "Per year" },
    ],
    quickFacts: [
      { label: "Location", value: "Bukhara, Uzbekistan" },
      { label: "Type", value: "Private, government licensed" },
      { label: "Recognition", value: "NMC recognised, WHO listed" },
      { label: "MBBS duration", value: "6 years" },
      { label: "Medium", value: "100% English" },
      { label: "MBBS tuition", value: "USD 2,900 / year" },
      { label: "IELTS / TOEFL", value: "Not required" },
      { label: "Hospitals", value: "Own teaching hospital + 36+ affiliated" },
      { label: "Intake", value: "September / October" },
    ],
    eligibility: standardEligibility,
    documents: standardDocuments,
    admissionSteps: standardSteps,
    campus: [
      { title: "Teaching hospital", text: "The university's own hospital gives students early, supervised exposure to real patients alongside 36+ affiliated hospitals for rotations." },
      { title: "Labs & library", text: "Anatomy, dentistry and science labs, plus a large library and computer room for e-learning and exam preparation." },
      { title: "Sports & wellness", text: "Indoor sports hall, gym and outdoor stadium for a balanced student life." },
      { title: "Canteen", text: "On-campus canteen with Indian food options." },
    ],
    hostel: [
      "Separate hostel accommodation for boys and girls",
      "Furnished shared rooms with heating, Wi-Fi and laundry access",
      "Indian mess serving vegetarian and non-vegetarian meals",
      "24×7 security and wardens",
    ],
    fmge: [
      "BITU's MBBS is structured to satisfy the NMC FMGL Regulations 2021, so graduates can appear for the Indian licensing exam (FMGE today, NExT once notified).",
      "Indian-qualified faculty integrate licensing-exam preparation into the curriculum, with regular mock tests in clinical years.",
      "Royal Med Global also connects students with FMGE/NExT coaching resources during their final years.",
    ],
    myths: [
      { myth: "Low fees mean low quality.", fact: "Fees are low because living costs in Uzbekistan are low. Teaching quality depends on faculty, hospitals and curriculum, which you can verify." },
      { myth: "You need to know Russian or Uzbek to study.", fact: "The MBBS is taught fully in English. Basic local language classes help with patient interaction during clinical years." },
      { myth: "Indian food is not available.", fact: "Indian mess facilities with vegetarian food are available for students." },
      { myth: "Foreign MBBS is not valid in India.", fact: "A degree from an NMC-compliant programme is valid once you clear the Indian licensing exam and complete the required internship." },
    ],
    faqs: [
      { q: "What is the MBBS fee at BITU?", a: "Tuition for MBBS is USD 2,900 per year. Hostel and mess are charged separately. Fees are indicative and confirmed at the time of admission." },
      { q: "Is BITU recognised by NMC?", a: "Yes. BITU is government licensed, WHO listed and its MBBS programme is designed to meet NMC FMGL Regulations 2021." },
      { q: "Is IELTS required for BITU?", a: "No. IELTS or TOEFL is not required for Indian students." },
      { q: "Does BITU have Indian food?", a: "Yes, Indian mess facilities are available for students." },
    ],
  },

  // ---------- Placeholder partner universities (fees to be confirmed) ----------
  placeholderUniversity({
    slug: "kazan-federal-university",
    photo: { src: "/images/photos/city-kazan.webp", alt: "Kazan city skyline (city photo, not the campus)" },
    name: "Kazan Federal University",
    shortName: "KFU",
    city: "Kazan, Russia",
    country: "russia",
    duration: 6,
    summary: "One of Russia's oldest universities, with an Institute of Fundamental Medicine and Biology offering English-medium medicine.",
  }),
  placeholderUniversity({
    slug: "bashkir-state-medical-university",
    photo: { src: "/images/photos/city-ufa.webp", alt: "Ufa at sunset (city photo, not the campus)" },
    name: "Bashkir State Medical University",
    shortName: "BSMU",
    city: "Ufa, Russia",
    country: "russia",
    duration: 6,
    summary: "A long-established state medical university in Ufa with a large international student body.",
  }),
  placeholderUniversity({
    slug: "tbilisi-state-medical-university",
    photo: { src: "/images/photos/country-georgia.webp", alt: "Old Town of Tbilisi (city photo, not the campus)" },
    name: "Tbilisi State Medical University",
    shortName: "TSMU",
    city: "Tbilisi, Georgia",
    country: "georgia",
    duration: 6,
    summary: "Georgia's leading public medical university in the capital, Tbilisi.",
  }),
  placeholderUniversity({
    slug: "david-tvildiani-medical-university",
    photo: { src: "/images/photos/city-tbilisi-2.webp", alt: "Narikala fortress above Tbilisi (city photo, not the campus)" },
    name: "David Tvildiani Medical University",
    shortName: "DTMU",
    city: "Tbilisi, Georgia",
    country: "georgia",
    duration: 6,
    summary: "A private medical university in Tbilisi known for its English-medium MD programme.",
  }),
  placeholderUniversity({
    slug: "al-farabi-kazakh-national-university",
    photo: { src: "/images/photos/country-kazakhstan.webp", alt: "Mountains above Almaty (city photo, not the campus)" },
    name: "Al-Farabi Kazakh National University",
    shortName: "KazNU",
    city: "Almaty, Kazakhstan",
    country: "kazakhstan",
    duration: 6,
    summary: "Kazakhstan's flagship national university in Almaty, with a Higher School of Medicine.",
  }),
  placeholderUniversity({
    slug: "astana-medical-university",
    photo: { src: "/images/photos/city-astana.webp", alt: "View over Astana (city photo, not the campus)" },
    name: "Astana Medical University",
    shortName: "AMU",
    city: "Astana, Kazakhstan",
    country: "kazakhstan",
    duration: 6,
    summary: "A public medical university in the capital city, Astana.",
  }),
  placeholderUniversity({
    slug: "osh-state-university",
    photo: { src: "/images/photos/city-osh.webp", alt: "Sulayman Mountain in Osh (city photo, not the campus)" },
    name: "Osh State University",
    shortName: "OshSU",
    city: "Osh, Kyrgyzstan",
    country: "kyrgyzstan",
    duration: 6,
    summary: "A large public university in southern Kyrgyzstan with an international medical faculty.",
  }),
  placeholderUniversity({
    slug: "kyrgyz-state-medical-academy",
    photo: { src: "/images/photos/city-bishkek.webp", alt: "City view of Bishkek (city photo, not the campus)" },
    name: "Kyrgyz State Medical Academy",
    shortName: "KSMA",
    city: "Bishkek, Kyrgyzstan",
    country: "kyrgyzstan",
    duration: 6,
    summary: "The main state medical academy in Bishkek.",
  }),
  placeholderUniversity({
    slug: "kathmandu-university-school-of-medical-sciences",
    photo: { src: "/images/photos/edu-lab.webp", alt: "Medical laboratory work (illustrative photo, not the campus)" },
    name: "Kathmandu University School of Medical Sciences",
    shortName: "KUSMS",
    city: "Dhulikhel, Nepal",
    country: "nepal",
    duration: 5.5,
    summary: "The medical school of Kathmandu University, linked with Dhulikhel Hospital.",
  }),
  placeholderUniversity({
    slug: "bp-koirala-institute-of-health-sciences",
    photo: { src: "/images/photos/city-dharan.webp", alt: "Dharan, Nepal (city photo, not the campus)" },
    name: "B.P. Koirala Institute of Health Sciences",
    shortName: "BPKIHS",
    city: "Dharan, Nepal",
    country: "nepal",
    duration: 5.5,
    summary: "An autonomous health sciences university in Dharan, eastern Nepal.",
  }),
  placeholderUniversity({
    slug: "holy-family-red-crescent-medical-college",
    photo: { src: "/images/photos/city-dhaka.webp", alt: "Dhaka skyline (city photo, not the campus)" },
    name: "Holy Family Red Crescent Medical College",
    shortName: "HFRCMC",
    city: "Dhaka, Bangladesh",
    country: "bangladesh",
    duration: 6,
    summary: "A private medical college in Dhaka with an attached hospital.",
  }),
  placeholderUniversity({
    slug: "enam-medical-college",
    photo: { src: "/images/photos/city-savar.webp", alt: "National Martyrs’ Memorial, Savar (area photo, not the campus)" },
    name: "Enam Medical College",
    shortName: "EMC",
    city: "Savar, Dhaka, Bangladesh",
    country: "bangladesh",
    duration: 6,
    summary: "A private medical college with its own hospital in Savar, near Dhaka.",
  }),
];

export function getUniversity(slug: string) {
  return universities.find((u) => u.slug === slug);
}

export function universitiesInCountry(country: string) {
  return universities.filter((u) => u.country === country);
}

export function mbbsCourse(u: University) {
  return u.courses.find((c) => c.course === "mbbs") ?? u.courses[0];
}

/** Lowest confirmed yearly tuition for a university (used on cards and fee filter). */
export function startingFee(u: University): number | null {
  const fees = u.courses.map((c) => c.tuitionPerYearUSD).filter((f): f is number => f !== null);
  return fees.length ? Math.min(...fees) : null;
}

export function similarUniversities(u: University, limit = 3) {
  const sameCountry = universities.filter((x) => x.slug !== u.slug && x.country === u.country);
  const others = universities.filter((x) => x.slug !== u.slug && x.country !== u.country);
  return [...sameCountry, ...others.sort((a, b) => Number(!!b.featured) - Number(!!a.featured))].slice(0, limit);
}
