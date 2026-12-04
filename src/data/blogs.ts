/**
 * Draft articles written for Royal Med Global.
 * TODO(client): review each article (especially regulatory details) before publishing,
 * and update dates/authors as needed.
 */
export type BlogSection = { heading?: string; paragraphs?: string[]; bullets?: string[] };

export type Blog = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO date
  readMinutes: number;
  cover: string;
  author: string;
  sections: BlogSection[];
};

export const blogs: Blog[] = [
  {
    slug: "nmc-fmgl-regulations-2021-explained",
    title: "NMC FMGL Regulations 2021, Explained Simply",
    excerpt:
      "The four conditions every foreign MBBS must meet for you to practise in India, and the questions to ask any university before you apply.",
    category: "Rules & Regulations",
    date: "2026-11-20",
    readMinutes: 7,
    cover: "/images/photos/blog-nmc.webp",
    author: "Royal Med Global Team",
    sections: [
      {
        paragraphs: [
          "In November 2021 the National Medical Commission (NMC) notified the Foreign Medical Graduate Licentiate (FMGL) Regulations. They apply to every Indian student who began a foreign medical course after that date, and they decide whether your degree will let you practise in India. Here is what they mean in practice.",
        ],
      },
      {
        heading: "1. Minimum course length",
        paragraphs: [
          "The medical course must last at least 54 months (four and a half years) of study. This is why reputable programmes in Central Asia and Russia are six years long.",
        ],
      },
      {
        heading: "2. Internship at the same university",
        paragraphs: [
          "You must complete a supervised internship of at least 12 months in the same foreign institution, in the same country where you studied. Splitting study and internship across countries is not allowed.",
        ],
      },
      {
        heading: "3. English as the medium of instruction",
        paragraphs: [
          "The entire course must be taught in English. Learning the local language for patient interaction is encouraged, but lectures and exams must be in English.",
        ],
      },
      {
        heading: "4. Licence to practise in that country",
        paragraphs: [
          "Your degree must make you eligible for registration to practise medicine in the country where you studied, on the same footing as that country's own graduates.",
        ],
      },
      {
        heading: "After you graduate",
        bullets: [
          "Clear the Indian licensing exam: FMGE today, NExT once it is implemented",
          "Complete a 12-month supervised internship in India",
          "Apply for permanent registration with the NMC/State Medical Council",
        ],
      },
      {
        heading: "Questions to ask any university",
        bullets: [
          "Is the full course 54+ months, plus a 12-month internship on site?",
          "Is every subject taught and examined in English?",
          "Will I be eligible for a medical licence in this country?",
          "Can you share proof (licence, WDOMS listing, curriculum)?",
        ],
        paragraphs: [
          "Regulations can be updated. Always check the latest notifications on the NMC website before making a final decision; our counsellors keep track of changes for you.",
        ],
      },
    ],
  },
  {
    slug: "mbbs-in-uzbekistan-complete-guide",
    title: "MBBS in Uzbekistan: The Complete Guide for Indian Students",
    excerpt:
      "Why Uzbekistan has become a favourite for NEET-qualified students: fees, universities, living costs, food, climate and the admission timeline.",
    category: "Country Guides",
    date: "2026-11-05",
    readMinutes: 8,
    cover: "/images/bukhara-city.jpg",
    author: "Royal Med Global Team",
    sections: [
      {
        paragraphs: [
          "A few years ago Uzbekistan was rarely mentioned in MBBS-abroad conversations. Today it is one of the first countries families ask about, thanks to low fees, English-medium teaching, short flights from Delhi and a culture that feels familiar.",
        ],
      },
      {
        heading: "What it costs",
        paragraphs: [
          "Tuition at good universities starts below USD 3,000 a year. For example, MBBS at Bukhara Innovative Education and Medical University (BITU) is USD 2,900 per year. Add hostel, food, visa and flights and a six-year budget of roughly ₹20–32 lakh is realistic.",
        ],
      },
      {
        heading: "Why students choose it",
        bullets: [
          "Government-licensed, NMC-compliant universities",
          "No IELTS/TOEFL",
          "Indian mess and a large Indian student community",
          "About three hours' flight from Delhi",
          "Safe, student-friendly cities",
        ],
      },
      {
        heading: "Admission timeline",
        bullets: [
          "June–July: NEET results, counselling and shortlisting",
          "July–August: applications and admission letters",
          "August–September: documents, apostille and visa",
          "September–October: departure and start of classes",
        ],
      },
      {
        heading: "Things to keep in mind",
        paragraphs: [
          "Winters are cold, so pack well. Basic Uzbek or Russian helps in clinical years, and universities teach it. Most importantly, choose a university whose programme meets NMC rules; not every institution does.",
        ],
      },
    ],
  },
  {
    slug: "documents-checklist-mbbs-abroad",
    title: "Documents Checklist for MBBS Abroad (and How to Avoid Delays)",
    excerpt:
      "Every document you need, from passport to apostille, plus the small mistakes that cost students weeks.",
    category: "Admission Process",
    date: "2026-10-22",
    readMinutes: 5,
    cover: "/images/photos/blog-documents.webp",
    author: "Royal Med Global Team",
    sections: [
      {
        heading: "Core documents",
        bullets: [
          "Passport valid for at least 18 months",
          "Class 10 and 12 marksheets and certificates",
          "NEET-UG scorecard",
          "Birth certificate",
          "Passport-size photos (white background)",
          "Medical fitness certificate and HIV test",
        ],
      },
      {
        heading: "Translation and apostille",
        paragraphs: [
          "Many countries need your documents translated and legalised. Apostille is done through the Ministry of External Affairs after state-level attestation, and it can take 1–3 weeks. Start early.",
        ],
      },
      {
        heading: "Common mistakes",
        bullets: [
          "Name spelt differently on passport and marksheets",
          "Passport expiring during the first year",
          "Photos with coloured backgrounds",
          "Waiting for results before applying for a passport",
        ],
      },
    ],
  },
  {
    slug: "fmge-vs-next",
    title: "FMGE vs NExT: What Foreign Medical Graduates Need to Know",
    excerpt:
      "How the Indian licensing exam works today, what NExT is expected to change, and how to prepare from your first year abroad.",
    category: "Licensing Exams",
    date: "2026-10-08",
    readMinutes: 6,
    cover: "/images/photos/blog-fmge-next.webp",
    author: "Royal Med Global Team",
    sections: [
      {
        heading: "FMGE today",
        paragraphs: [
          "The Foreign Medical Graduate Examination (FMGE) is conducted by the National Board of Examinations, usually twice a year. It is a screening test of 300 multiple-choice questions, and you must score at least 150 to pass.",
        ],
      },
      {
        heading: "What is NExT?",
        paragraphs: [
          "The National Exit Test (NExT) is planned as a common final-year exam for all medical graduates in India, Indian and foreign-trained alike. It is intended to serve as the licensing exam and the basis for postgraduate admissions. Its implementation timeline has changed more than once, so follow official NMC notices.",
        ],
      },
      {
        heading: "How to prepare from day one",
        bullets: [
          "Take your pre-clinical subjects seriously; they form a big part of the exam",
          "Use standard Indian reference books alongside your university curriculum",
          "Attend clinical postings actively and keep case notes",
          "Start structured revision and mock tests from the fourth year",
        ],
      },
    ],
  },
  {
    slug: "budget-planning-mbbs-abroad",
    title: "How to Plan Your Budget for MBBS Abroad",
    excerpt:
      "Tuition is only part of the cost. Here is a simple way to estimate the full six-year budget, including the costs families often forget.",
    category: "Fees & Finance",
    date: "2026-09-25",
    readMinutes: 6,
    cover: "/images/photos/blog-budget.webp",
    author: "Royal Med Global Team",
    sections: [
      {
        heading: "The five big buckets",
        bullets: [
          "Tuition (per year × years)",
          "Hostel (per year)",
          "Food / mess (per month)",
          "Visa extensions, insurance and registration (per year)",
          "Flights (usually one round trip per year)",
        ],
      },
      {
        heading: "Costs people forget",
        bullets: [
          "Document translation and apostille",
          "Winter clothing",
          "Books, uniform and lab equipment",
          "Exchange-rate movements over six years",
        ],
      },
      {
        heading: "Plan for currency changes",
        paragraphs: [
          "Fees are usually in US dollars, so the rupee amount can change from year to year. Build a 5–10% buffer into your plan. Our cost calculator lets you change the exchange rate to see the impact.",
        ],
      },
      {
        heading: "Education loans",
        paragraphs: [
          "Many banks offer education loans for MBBS abroad at NMC-compliant universities. Keep your admission letter, fee structure and cost sheet ready when you apply.",
        ],
      },
    ],
  },
  {
    slug: "hostel-life-abroad",
    title: "Hostel Life Abroad: What Your First Year Really Looks Like",
    excerpt:
      "Rooms, roommates, food, festivals and routines: an honest picture of hostel life for Indian medical students abroad.",
    category: "Student Life",
    date: "2026-09-10",
    readMinutes: 5,
    cover: "/images/photos/blog-hostel.webp",
    author: "Royal Med Global Team",
    sections: [
      {
        paragraphs: [
          "For most students, MBBS abroad is their first time living away from home. The first few weeks are a mix of excitement and homesickness, and both are normal.",
        ],
      },
      {
        heading: "Rooms and roommates",
        paragraphs: [
          "Hostel rooms are usually shared by two to four students, with heating, study desks and Wi-Fi. Many universities group Indian students together, which helps with settling in.",
        ],
      },
      {
        heading: "Food",
        paragraphs: [
          "Indian mess facilities serve familiar meals. Many students also cook simple dishes in shared kitchens, so a small pressure cooker is a popular packing item.",
        ],
      },
      {
        heading: "Tips for a smooth first year",
        bullets: [
          "Keep a fixed study routine from week one",
          "Make friends with seniors; they are your best guides",
          "Join sports or cultural clubs",
          "Call home regularly, but give yourself time to adjust",
        ],
      },
    ],
  },
  {
    slug: "neet-score-for-mbbs-abroad",
    title: "What NEET Score Do You Need for MBBS Abroad?",
    excerpt:
      "You don't need a high rank, but you do need to qualify. Here's what 'NEET qualified' means and how it affects your options.",
    category: "NEET",
    date: "2026-08-28",
    readMinutes: 4,
    cover: "/images/photos/blog-neet.webp",
    author: "Royal Med Global Team",
    sections: [
      {
        heading: "Qualifying is what matters",
        paragraphs: [
          "To study MBBS abroad and later practise in India, you must be NEET-UG qualified, which means scoring at or above the qualifying percentile for your category (50th percentile for General, 40th for SC/ST/OBC, 45th for PwD-General). The exact marks change every year with the paper's difficulty.",
        ],
      },
      {
        heading: "Does a higher score help?",
        paragraphs: [
          "Most universities abroad do not admit on rank, but a stronger score can help with scholarships at some institutions and is a good sign that you are ready for the course.",
        ],
      },
      {
        heading: "Check your eligibility",
        paragraphs: [
          "Our NEET eligibility checker looks at your qualification status, PCB percentage, category and age, and tells you instantly whether you meet NMC requirements.",
        ],
      },
    ],
  },
  {
    slug: "choosing-the-right-university",
    title: "7 Questions to Ask Before Choosing a Medical University Abroad",
    excerpt:
      "A practical checklist for students and parents to compare universities beyond the brochure.",
    category: "Admission Process",
    date: "2026-08-12",
    readMinutes: 5,
    cover: "/images/photos/blog-questions.webp",
    author: "Royal Med Global Team",
    sections: [
      {
        bullets: [
          "Does the programme meet all NMC FMGL 2021 conditions?",
          "Which hospitals will I train in, and how many patients do they see?",
          "Who teaches, and are there Indian-qualified faculty?",
          "What is the full six-year cost, not just tuition?",
          "Where will I live, and what will I eat?",
          "How have past Indian students performed in FMGE?",
          "Can I speak with current Indian students?",
        ],
      },
      {
        paragraphs: [
          "A good consultant should help you answer every one of these questions with evidence. If any answer is vague, ask again or look elsewhere.",
        ],
      },
    ],
  },
];

export function getBlog(slug: string) {
  return blogs.find((b) => b.slug === slug);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sept", "Oct", "Nov", "Dec"];

/** "2026-03-14" -> "14 Mar 2026". Manual, so server and browser always agree. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
