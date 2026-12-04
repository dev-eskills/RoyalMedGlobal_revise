import type { FAQ } from "./faqs";

export type Country = {
  slug: string; // used in /mbbs-in-[slug]
  name: string;
  flag: string;
  capital: string;
  tagline: string;
  /** Two colours for the placeholder gradient artwork. */
  gradient: [string, string];
  image?: string;
  intro: string;
  quickFacts: { label: string; value: string }[];
  whyStudy: { title: string; text: string }[];
  /**
   * Indicative budget ranges in USD per year.
   * TODO(client): confirm these ranges against current partner-university fee sheets.
   */
  budget: {
    tuitionPerYear: string;
    hostelPerYear: string;
    livingPerMonth: string;
    totalCourse: string;
  };
  visaSteps: string[];
  life: { food: string; climate: string; safety: string };
  pros: string[];
  cons: string[];
  faqs: FAQ[];
};

const commonVisa = (country: string): string[] => [
  "Receive your official admission/invitation letter from the university",
  "Get your passport, academic documents and NEET scorecard translated and notarised (and apostilled or attested where required)",
  `Fill the ${country} student visa application and book an embassy/consulate appointment`,
  "Submit biometrics, medical certificate, bank documents and visa fee",
  "Receive the visa (usually within 2–4 weeks) and book flights with our team",
  "Register with local authorities within the required days after landing; our on-ground team assists",
];

export const countries: Country[] = [
  {
    slug: "uzbekistan",
    image: "/images/photos/country-uzbekistan.webp",
    name: "Uzbekistan",
    flag: "🇺🇿",
    capital: "Tashkent",
    tagline: "Affordable, safe and fast-growing hub for Indian medical students",
    gradient: ["#001DA5", "#3D7BF0"],
    intro:
      "Uzbekistan has quickly become one of the most practical choices for Indian students who want an NMC-compliant MBBS at a sensible budget. Universities are government licensed, courses run in English, and the culture, food and climate feel familiar to many Indian families. Historic cities like Bukhara and Samarkand add a safe, student-friendly setting.",
    quickFacts: [
      { label: "Course duration", value: "6 years (MBBS)" },
      { label: "Medium", value: "English" },
      { label: "IELTS / TOEFL", value: "Not required" },
      { label: "Flight from Delhi", value: "≈ 3 hours" },
      { label: "Intake", value: "September / October" },
      { label: "Currency", value: "Uzbek som (UZS)" },
    ],
    whyStudy: [
      { title: "Low tuition", text: "Annual tuition at partner universities starts below USD 3,000, among the lowest for English-medium MBBS." },
      { title: "Close to India", text: "Direct flights of about three hours make it easy for parents to visit and for students to fly home." },
      { title: "Familiar food & culture", text: "Indian mess options, a large Indian student community and a hospitable local culture help students settle quickly." },
      { title: "Clinical exposure", text: "Universities work with large networks of affiliated hospitals for clinical rotations." },
    ],
    budget: {
      tuitionPerYear: "USD 2,900 – 4,500",
      hostelPerYear: "USD 600 – 1,200",
      livingPerMonth: "USD 100 – 150",
      totalCourse: "USD 22,000 – 35,000 (≈ ₹20–32 lakh)",
    },
    visaSteps: commonVisa("Uzbekistan"),
    life: {
      food: "Indian mess is available at most universities. Local cuisine (plov, breads, grilled vegetables) is mild and vegetarian options are easy to find.",
      climate: "Continental: hot, dry summers (up to 40 °C) and cold winters (around 0 °C). Pack light cottons and a good winter jacket.",
      safety: "Uzbekistan is considered one of the safer countries in the region, with low crime and a welcoming attitude toward Indian students.",
    },
    pros: ["Very affordable", "No IELTS/TOEFL", "Short flight from India", "Indian food widely available", "Growing Indian student community"],
    cons: ["Local language (Uzbek/Russian) needed for patient interaction; universities teach basics", "Newer destination, so choose universities carefully", "Cold winters"],
    faqs: [
      { q: "Is MBBS in Uzbekistan valid in India?", a: "Yes, provided the university and the course structure meet the NMC FMGL Regulations 2021 (54 months of study, 12-month internship in the same university, English medium) and you clear the Indian licensing exam. We only recommend universities that meet these conditions." },
      { q: "Do I need NEET to study MBBS in Uzbekistan?", a: "Yes. Indian students must be NEET-UG qualified to be eligible for practice in India after graduation." },
      { q: "What is the total cost of MBBS in Uzbekistan?", a: "Depending on the university, the full six-year cost including tuition, hostel and food is typically in the USD 22,000–35,000 range. Use our cost calculator for a detailed estimate." },
    ],
  },
  {
    slug: "russia",
    image: "/images/photos/country-russia.webp",
    name: "Russia",
    flag: "🇷🇺",
    capital: "Moscow",
    tagline: "Long-established medical universities with large teaching hospitals",
    gradient: ["#0C1645", "#3A4BB8"],
    intro:
      "Russia has trained Indian doctors for decades. Its state medical universities are large, well equipped and attached to busy city hospitals. English-medium programmes are widely available, and many universities have dedicated Indian student offices.",
    quickFacts: [
      { label: "Course duration", value: "6 years" },
      { label: "Medium", value: "English (Russian taught alongside)" },
      { label: "IELTS / TOEFL", value: "Not required" },
      { label: "Intake", value: "September" },
      { label: "Currency", value: "Russian rouble (RUB)" },
      { label: "Climate", value: "Cold winters" },
    ],
    whyStudy: [
      { title: "Legacy institutions", text: "Many universities are over a century old with strong research and clinical departments." },
      { title: "Large hospitals", text: "City hospitals offer high patient volumes for clinical learning." },
      { title: "Big Indian community", text: "Thousands of Indian students study in Russia, with Indian mess and festivals on campus." },
      { title: "Moderate cost", text: "Tuition is generally moderate for the quality of infrastructure on offer." },
    ],
    budget: {
      tuitionPerYear: "USD 4,000 – 7,000",
      hostelPerYear: "USD 500 – 1,000",
      livingPerMonth: "USD 150 – 200",
      totalCourse: "USD 30,000 – 50,000 (≈ ₹27–45 lakh)",
    },
    visaSteps: commonVisa("Russian"),
    life: {
      food: "Indian mess and Indian grocery stores are common in cities with many Indian students.",
      climate: "Long, very cold winters (can go well below −10 °C) and pleasant summers.",
      safety: "University towns are generally safe for students; follow university guidelines and stay in university hostels.",
    },
    pros: ["Established universities", "Strong infrastructure", "Large Indian community"],
    cons: ["Harsh winters", "Russian language needed in clinical years", "Check current travel and banking advisories"],
    faqs: [
      { q: "Is MBBS in Russia recognised in India?", a: "Graduates from universities and programmes that meet NMC FMGL 2021 conditions can appear for the Indian licensing exam. We verify each programme before recommending it." },
      { q: "How do fee payments work for Russia?", a: "Payment channels can change; our team will explain the current, safe way to pay university fees at the time of admission." },
    ],
  },
  {
    slug: "georgia",
    image: "/images/photos/city-tbilisi-2.webp",
    name: "Georgia",
    flag: "🇬🇪",
    capital: "Tbilisi",
    tagline: "European-style medical education in a safe, scenic country",
    gradient: ["#1B2A7A", "#E2A20C"],
    intro:
      "Georgia offers European-standard medical programmes taught fully in English, with a pleasant climate and a welcoming environment. It suits students who want a European curriculum at a cost well below Western Europe.",
    quickFacts: [
      { label: "Course duration", value: "6 years" },
      { label: "Medium", value: "English" },
      { label: "IELTS / TOEFL", value: "Usually not required" },
      { label: "Intake", value: "September / February" },
      { label: "Currency", value: "Georgian lari (GEL)" },
      { label: "Climate", value: "Mild" },
    ],
    whyStudy: [
      { title: "European curriculum", text: "Programmes follow European credit (ECTS) structures." },
      { title: "Safe & friendly", text: "Georgia is known for its hospitality and low crime." },
      { title: "Mild climate", text: "Milder winters than Russia or Central Asia." },
      { title: "Global exposure", text: "Classmates from many countries." },
    ],
    budget: {
      tuitionPerYear: "USD 5,000 – 8,000",
      hostelPerYear: "USD 1,500 – 3,000",
      livingPerMonth: "USD 200 – 300",
      totalCourse: "USD 40,000 – 60,000 (≈ ₹36–54 lakh)",
    },
    visaSteps: commonVisa("Georgian"),
    life: {
      food: "Indian restaurants and mess facilities are available in Tbilisi and Batumi.",
      climate: "Mild winters and warm summers in most cities.",
      safety: "Rated as one of the safer countries for international students.",
    },
    pros: ["European-style degree", "Fully English", "Pleasant climate"],
    cons: ["Higher cost than Central Asia", "Many students rent private flats, so budget carefully"],
    faqs: [
      { q: "Is Georgia expensive for MBBS?", a: "It costs more than Uzbekistan or Kyrgyzstan but less than most private medical colleges in India." },
    ],
  },
  {
    slug: "kazakhstan",
    image: "/images/photos/country-kazakhstan.webp",
    name: "Kazakhstan",
    flag: "🇰🇿",
    capital: "Astana",
    tagline: "Modern cities, national universities and balanced costs",
    gradient: ["#0E5E8C", "#36B3D9"],
    intro:
      "Kazakhstan combines modern infrastructure with established national medical universities. Costs are moderate and English-medium programmes are offered at several universities.",
    quickFacts: [
      { label: "Course duration", value: "5–6 years" },
      { label: "Medium", value: "English" },
      { label: "IELTS / TOEFL", value: "Not required" },
      { label: "Intake", value: "September" },
      { label: "Currency", value: "Kazakhstani tenge (KZT)" },
      { label: "Climate", value: "Cold winters" },
    ],
    whyStudy: [
      { title: "Modern infrastructure", text: "Cities like Almaty and Astana have modern hospitals and campuses." },
      { title: "Moderate fees", text: "Tuition sits between Central Asian and European options." },
      { title: "Stable environment", text: "A stable, peaceful country with good connectivity to India." },
    ],
    budget: {
      tuitionPerYear: "USD 4,000 – 6,000",
      hostelPerYear: "USD 600 – 1,200",
      livingPerMonth: "USD 150 – 200",
      totalCourse: "USD 30,000 – 45,000 (≈ ₹27–40 lakh)",
    },
    visaSteps: commonVisa("Kazakhstan"),
    life: {
      food: "Indian mess is available at universities with Indian students.",
      climate: "Cold winters and warm summers.",
      safety: "Generally safe for international students.",
    },
    pros: ["Modern cities", "Moderate costs", "Good hospitals"],
    cons: ["Cold winters", "Check duration matches the NMC 54-month rule for each university"],
    faqs: [
      { q: "Is the MBBS duration in Kazakhstan NMC compliant?", a: "Some programmes are 5 years plus internship. We check each university's structure against the NMC 54-month + 12-month internship requirement before recommending it." },
    ],
  },
  {
    slug: "kyrgyzstan",
    image: "/images/photos/country-kyrgyzstan.webp",
    name: "Kyrgyzstan",
    flag: "🇰🇬",
    capital: "Bishkek",
    tagline: "Budget-friendly MBBS with a large Indian student base",
    gradient: ["#7A2E8C", "#F9BD24"],
    intro:
      "Kyrgyzstan is a popular budget destination with many Indian students, Indian mess facilities and simple admission procedures. Choose carefully: quality varies between universities, and we focus on NMC-compliant options.",
    quickFacts: [
      { label: "Course duration", value: "6 years" },
      { label: "Medium", value: "English" },
      { label: "IELTS / TOEFL", value: "Not required" },
      { label: "Intake", value: "September" },
      { label: "Currency", value: "Kyrgyzstani som (KGS)" },
      { label: "Climate", value: "Cold winters" },
    ],
    whyStudy: [
      { title: "Very affordable", text: "Among the lowest total costs for MBBS abroad." },
      { title: "Indian community", text: "Large Indian student groups and Indian food." },
      { title: "Simple admission", text: "Straightforward documentation and visa process." },
    ],
    budget: {
      tuitionPerYear: "USD 3,500 – 5,000",
      hostelPerYear: "USD 500 – 1,000",
      livingPerMonth: "USD 100 – 150",
      totalCourse: "USD 25,000 – 38,000 (≈ ₹22–34 lakh)",
    },
    visaSteps: commonVisa("Kyrgyzstan"),
    life: {
      food: "Indian mess is widely available.",
      climate: "Cold, snowy winters; pleasant summers.",
      safety: "Generally safe; stay in university hostels and follow local guidance.",
    },
    pros: ["Low cost", "Indian food", "Large Indian community"],
    cons: ["University quality varies widely", "Cold winters"],
    faqs: [
      { q: "Which universities in Kyrgyzstan do you recommend?", a: "We shortlist based on NMC compliance, hospital access and student outcomes. Speak to a counsellor for the current list." },
    ],
  },
  {
    slug: "nepal",
    image: "/images/photos/country-nepal.webp",
    name: "Nepal",
    flag: "🇳🇵",
    capital: "Kathmandu",
    tagline: "Indian-pattern curriculum, no visa needed, close to home",
    gradient: ["#0C1645", "#4C7DD9"],
    intro:
      "Nepal's medical colleges follow a curriculum and disease profile very similar to India's, which many students find helpful for the licensing exam. Indian citizens do not need a visa, and travel is easy by road or air.",
    quickFacts: [
      { label: "Course duration", value: "5.5 years (incl. internship)" },
      { label: "Medium", value: "English" },
      { label: "Visa", value: "Not required for Indians" },
      { label: "Intake", value: "As per Nepal's entrance schedule" },
      { label: "Currency", value: "Nepalese rupee (NPR)" },
      { label: "Climate", value: "Similar to North India" },
    ],
    whyStudy: [
      { title: "Similar curriculum", text: "Syllabus and patient profile closely match India." },
      { title: "No visa", text: "Indian citizens can travel and study without a visa." },
      { title: "Familiar culture", text: "Food, language and festivals feel like home." },
    ],
    budget: {
      tuitionPerYear: "Varies; usually charged as a package",
      hostelPerYear: "USD 800 – 1,500",
      livingPerMonth: "USD 100 – 150",
      totalCourse: "≈ ₹50–70 lakh (to be confirmed)",
    },
    visaSteps: [
      "Check eligibility and the Nepal entrance exam / NEET requirements for the session",
      "Apply to the shortlisted colleges and appear for the entrance process",
      "Receive the admission letter and pay the first instalment",
      "Travel with your Indian passport or voter ID; no visa required",
    ],
    life: {
      food: "Indian food is everywhere.",
      climate: "Varies from warm plains to cold hills; Kathmandu has mild summers and cool winters.",
      safety: "Safe and familiar for Indian students.",
    },
    pros: ["No visa", "India-like curriculum", "Close to home"],
    cons: ["Higher total cost", "Limited seats", "Check duration against the NMC 54-month rule"],
    faqs: [
      { q: "Is MBBS in Nepal valid in India?", a: "It can be, if the programme satisfies the NMC FMGL 2021 conditions. We verify this college by college." },
    ],
  },
  {
    slug: "bangladesh",
    image: "/images/photos/country-bangladesh.webp",
    name: "Bangladesh",
    flag: "🇧🇩",
    capital: "Dhaka",
    tagline: "High FMGE pass rates and a curriculum close to India's",
    gradient: ["#0F6B4F", "#36B37E"],
    intro:
      "Bangladesh's medical colleges follow a curriculum close to India's and are known for strong clinical training. Indian students often perform well in the licensing exam after studying here.",
    quickFacts: [
      { label: "Course duration", value: "5 years + 1 year internship" },
      { label: "Medium", value: "English" },
      { label: "IELTS / TOEFL", value: "Not required" },
      { label: "Intake", value: "January" },
      { label: "Currency", value: "Bangladeshi taka (BDT)" },
      { label: "Climate", value: "Similar to East India" },
    ],
    whyStudy: [
      { title: "Similar disease pattern", text: "Clinical cases closely resemble those in India." },
      { title: "Strong clinical training", text: "Colleges attached to busy hospitals." },
      { title: "Cultural familiarity", text: "Food and lifestyle similar to India." },
    ],
    budget: {
      tuitionPerYear: "Usually charged as a package",
      hostelPerYear: "USD 800 – 1,500",
      livingPerMonth: "USD 100 – 150",
      totalCourse: "≈ ₹35–50 lakh (to be confirmed)",
    },
    visaSteps: commonVisa("Bangladesh"),
    life: {
      food: "Rice, fish and lentils are staples; vegetarian food is easily available.",
      climate: "Hot and humid with a monsoon season.",
      safety: "Colleges provide hostels and campus security; follow local advisories.",
    },
    pros: ["Curriculum close to India", "Strong clinical training", "Cultural familiarity"],
    cons: ["Higher cost than Central Asia", "Limited seats for foreign students"],
    faqs: [
      { q: "Do I need NEET for MBBS in Bangladesh?", a: "Yes, NEET qualification is required for Indian students who want to practise in India." },
    ],
  },
];

export function getCountry(slug: string) {
  return countries.find((c) => c.slug === slug);
}

export function countryPath(slug: string) {
  return `/mbbs-in-${slug}`;
}
