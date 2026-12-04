export type FAQ = { q: string; a: string };

/** General FAQs shown on the home page (and emitted as FAQ JSON-LD). */
export const homeFaqs: FAQ[] = [
  {
    q: "Is an MBBS degree from abroad valid in India?",
    a: "Yes, if the university and course meet the NMC Foreign Medical Graduate Licentiate Regulations 2021: at least 54 months of study, a 12-month internship at the same university, English as the medium of instruction, and registration eligibility in that country. You must then pass the Indian licensing exam (FMGE now, NExT once notified) and complete an internship in India.",
  },
  {
    q: "Do I need to qualify NEET to study MBBS abroad?",
    a: "Yes. Indian students must be NEET-UG qualified to be eligible to practise in India after a foreign medical degree. The score needed is the qualifying percentile for your category in the year you apply.",
  },
  {
    q: "How much does MBBS abroad cost in total?",
    a: "It depends on the country and university. Budget options in Central Asia can total roughly ₹20–35 lakh for six years including hostel and food, while Europe-style destinations cost more. Use our cost calculator for a university-wise breakdown.",
  },
  {
    q: "Is IELTS or TOEFL required?",
    a: "Most of our partner universities in Uzbekistan, Russia, Kazakhstan and Kyrgyzstan do not require IELTS or TOEFL for Indian students. Requirements are confirmed university by university.",
  },
  {
    q: "What does Royal Med Global charge?",
    a: "Your first counselling session is free. Our service charges are explained transparently in writing before you commit, with no hidden costs.",
  },
  {
    q: "Will someone help my child after they land?",
    a: "Yes. We arrange airport pickup, hostel check-in, local registration and SIM card support, and stay in touch with students and parents throughout the course.",
  },
  {
    q: "When should I start the admission process?",
    a: "Ideally right after NEET results. Seats at good universities fill quickly, and documents, apostille and visa take 4–8 weeks in total.",
  },
];

/** Parents' Corner questions. */
export const parentFaqs: FAQ[] = [
  {
    q: "How do I know the university is genuine?",
    a: "Ask for the university's licence, its listing in the World Directory of Medical Schools, and proof that the programme meets NMC FMGL 2021. We share these documents with every family before admission.",
  },
  {
    q: "How do we pay fees safely?",
    a: "Tuition should be paid directly to the university's official bank account against an official invoice. Never pay university tuition in cash to an individual.",
  },
  {
    q: "How often can my child come home?",
    a: "Most students visit once a year during summer vacation. Short direct flights from Delhi to Central Asia make this easy.",
  },
  {
    q: "What about food for vegetarian students?",
    a: "Our partner universities have Indian mess facilities with vegetarian options. We confirm food arrangements before admission.",
  },
  {
    q: "How will we stay updated on our child's progress?",
    a: "We stay in regular touch with students and share important updates (exam schedules, attendance concerns, hostel issues) with parents.",
  },
];
