export type CourseIcon =
  | "stethoscope"
  | "tooth"
  | "pill"
  | "heart-pulse"
  | "baby"
  | "brain";

export type Course = {
  slug: string;
  name: string;
  shortName: string;
  degree: string;
  duration: string;
  icon: CourseIcon;
  summary: string;
  overview: string[];
  eligibility: string[];
  careers: string[];
  highlights: string[];
};

export const courses: Course[] = [
  {
    slug: "mbbs",
    name: "MBBS (General Medicine)",
    shortName: "MBBS",
    degree: "MD / MBBS equivalent",
    duration: "6 years (incl. internship)",
    icon: "stethoscope",
    summary:
      "The path to becoming a licensed doctor in India, studied in English at NMC-compliant universities abroad.",
    overview: [
      "MBBS abroad is the most popular route for NEET-qualified students who could not secure an affordable government seat in India. Recognised foreign universities offer a structured six-year programme that covers pre-clinical sciences, para-clinical subjects and hands-on clinical rotations in affiliated hospitals.",
      "Under the NMC Foreign Medical Graduate Licentiate Regulations 2021, the course must run for at least 54 months, be taught in English, and include a 12-month internship at the same institution. Graduates then clear the licensing exam in India (FMGE today, NExT once it is notified) and complete an internship in India before registering to practise.",
    ],
    eligibility: [
      "NEET-UG qualified in the year of admission (or as per the validity window NMC allows)",
      "Physics, Chemistry, Biology/Biotechnology and English in Class 12",
      "Minimum 50% aggregate in PCB (40% for SC/ST/OBC, 45% for PwD-General)",
      "At least 17 years of age on or before 31 December of the admission year",
    ],
    careers: [
      "Practising doctor in India after FMGE/NExT and registration",
      "Postgraduate specialisation (MD/MS) in India or abroad",
      "Hospital medical officer, government health services",
      "Clinical research, public health and medical education",
    ],
    highlights: [
      "English-medium teaching",
      "NMC 2021 compliant course structure",
      "Clinical rotations in teaching hospitals",
      "Affordable compared with private colleges in India",
    ],
  },
  {
    slug: "bds",
    name: "BDS / Dentistry",
    shortName: "BDS",
    degree: "Doctor of Dental Medicine / Dentistry",
    duration: "5 years",
    icon: "tooth",
    summary:
      "A focused dental science degree with pre-clinical labs and supervised patient work in dental clinics.",
    overview: [
      "Dentistry abroad gives students a strong grounding in oral anatomy, dental materials, prosthodontics, orthodontics and oral surgery, with simulation labs before supervised clinical work.",
      "Students planning to practise in India should check the current Dental Council of India (DCI) rules for foreign dental graduates before enrolling. Our counsellors walk you through the latest requirements.",
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry, Biology and English",
      "NEET-UG qualification is strongly recommended for practice in India",
      "Minimum 17 years of age by 31 December of the admission year",
    ],
    careers: [
      "Dental surgeon in private or government clinics",
      "Own dental practice",
      "Specialisation (MDS) in orthodontics, endodontics, oral surgery and more",
      "Dental research and academics",
    ],
    highlights: [
      "Modern dental simulation labs",
      "Supervised clinical practice",
      "Shorter duration than MBBS",
    ],
  },
  {
    slug: "pharmacy",
    name: "Pharmacy",
    shortName: "Pharmacy",
    degree: "Bachelor / Doctor of Pharmacy",
    duration: "4–5 years",
    icon: "pill",
    summary:
      "Study drug science, pharmacology and clinical pharmacy for careers in healthcare and the pharmaceutical industry.",
    overview: [
      "Pharmacy programmes cover pharmaceutical chemistry, pharmacology, pharmacognosy and clinical pharmacy, with laboratory work throughout.",
      "Graduates work in hospital and retail pharmacy, drug manufacturing, quality control, regulatory affairs and clinical research.",
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry and Biology or Mathematics",
      "English proficiency (courses are taught in English)",
    ],
    careers: [
      "Hospital and clinical pharmacist",
      "Pharmaceutical industry (R&D, QA/QC, production)",
      "Drug regulatory affairs",
      "Medical representative and pharma marketing",
    ],
    highlights: ["Strong lab component", "Industry-oriented curriculum", "Wide career options"],
  },
  {
    slug: "nursing",
    name: "Nursing",
    shortName: "Nursing",
    degree: "B.Sc Nursing",
    duration: "4 years",
    icon: "heart-pulse",
    summary:
      "Train as a professional nurse with strong clinical exposure, in demand in India and worldwide.",
    overview: [
      "Nursing degrees combine biomedical sciences with patient care, community health and clinical placements.",
      "Internationally trained nurses are in high demand. Some countries require additional licensing exams before practice, which we help you plan for.",
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry, Biology and English",
      "Minimum 17 years of age at admission",
    ],
    careers: [
      "Staff nurse in hospitals and clinics",
      "Critical care, paediatric and community nursing",
      "Nurse educator",
      "Opportunities abroad after licensing",
    ],
    highlights: ["High global demand", "Hands-on clinical training", "Shorter, affordable programme"],
  },
  {
    slug: "pediatrics",
    name: "Pediatrics",
    shortName: "Pediatrics",
    degree: "Medical degree (Pediatrics faculty)",
    duration: "6 years",
    icon: "baby",
    summary:
      "A medical degree track focused on child health, offered by some universities as a separate faculty.",
    overview: [
      "Some universities in Central Asia run a dedicated Pediatrics faculty alongside General Medicine. The curriculum follows medical sciences with a stronger emphasis on child health and neonatal care.",
      "If you plan to practise in India, discuss with our counsellors how a Pediatrics-faculty degree is treated under current NMC rules before choosing it over General Medicine (MBBS).",
    ],
    eligibility: [
      "Class 12 with Physics, Chemistry, Biology and English",
      "NEET-UG qualification recommended",
    ],
    careers: ["Child-health focused clinical roles", "Further specialisation", "Research and public health"],
    highlights: ["Child-health focus", "Clinical exposure in paediatric departments"],
  },
  {
    slug: "psychology",
    name: "Psychology",
    shortName: "Psychology",
    degree: "Bachelor of Psychology",
    duration: "4 years",
    icon: "brain",
    summary:
      "Understand human behaviour and mental health, with pathways into counselling, clinical and organisational psychology.",
    overview: [
      "Psychology programmes cover developmental, cognitive, social and clinical psychology along with research methods.",
      "It is a strong option for students who want a health-sciences career that is not centred on clinical medicine.",
    ],
    eligibility: ["Class 12 in any stream (Biology preferred)", "English proficiency"],
    careers: ["Counselling psychologist (after further study)", "HR and organisational roles", "Research", "School and community programmes"],
    highlights: ["Growing field in India", "Flexible career paths"],
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}
