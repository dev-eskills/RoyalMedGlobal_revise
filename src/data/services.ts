export type ServiceIcon = "messages" | "list-checks" | "file-check" | "plane" | "luggage" | "map-pin";

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: ServiceIcon;
  image: string;
  description: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "counselling",
    title: "Career Counselling",
    short: "Honest, one-to-one guidance",
    icon: "messages",
    image: "/images/classroom.jpg",
    description:
      "A free, unhurried session with a counsellor who looks at your NEET score, budget and goals, and tells you plainly which options make sense, including when staying in India is the better choice.",
    bullets: [
      "NEET score and eligibility review",
      "Budget planning for the full course",
      "Country and course fit discussion",
      "Parents welcome in every session",
    ],
  },
  {
    slug: "shortlisting",
    title: "University Shortlisting",
    short: "Only NMC-compliant options",
    icon: "list-checks",
    image: "/images/library-1.jpg",
    description:
      "We compare universities on NMC compliance, hospital access, faculty, hostel, food and total cost, and give you a shortlist you can verify yourself.",
    bullets: [
      "NMC FMGL 2021 compliance check",
      "Side-by-side cost comparison",
      "Hostel and food assessment",
      "Connect with current students",
    ],
  },
  {
    slug: "admission",
    title: "Admission & Documents",
    short: "Error-free paperwork",
    icon: "file-check",
    image: "/images/campus-gate.jpg",
    description:
      "From application to admission letter, we prepare, translate, notarise and apostille every document so nothing delays your seat.",
    bullets: [
      "Application filing with the university",
      "Admission/invitation letter follow-up",
      "Translation, notary and apostille",
      "Fee paid directly to the university",
    ],
  },
  {
    slug: "visa-travel",
    title: "Visa & Travel",
    short: "Visa filing and group flights",
    icon: "plane",
    image: "/images/bukhara-city.jpg",
    description:
      "We file and track your student visa, book flights, and arrange group departures so students travel together with a coordinator.",
    bullets: [
      "Student visa application and tracking",
      "Forex and travel insurance guidance",
      "Flight booking at student fares",
      "Group departure with coordinator",
    ],
  },
  {
    slug: "pre-departure",
    title: "Pre-departure Briefing",
    short: "Ready before you fly",
    icon: "luggage",
    image: "/images/it-room.jpg",
    description:
      "A detailed briefing for students and parents on what to pack, money and banking, rules, culture, and how the first few weeks will go.",
    bullets: [
      "Packing checklist for the climate",
      "Money, SIM and banking setup",
      "Academic expectations and rules",
      "Meet your batchmates",
    ],
  },
  {
    slug: "post-landing",
    title: "Post-landing Support",
    short: "We stay with you for 6 years",
    icon: "map-pin",
    image: "/images/hospital.jpg",
    description:
      "Airport pickup, hostel check-in, registration and ongoing support throughout the course, with regular updates for parents.",
    bullets: [
      "Airport pickup and hostel check-in",
      "Local registration and visa extensions",
      "On-ground help when issues arise",
      "Regular parent updates",
    ],
  },
];

export const journeySteps = [
  {
    title: "Free counselling",
    text: "Talk to us about your NEET score, budget and goals.",
    handles: ["NEET score & eligibility check", "Budget and country options", "Parents welcome on every call"],
    next: "Same week",
  },
  {
    title: "Shortlist",
    text: "Get a shortlist of NMC-compliant universities that fit.",
    handles: ["NMC FMGL 2021 compliance check", "Written six-year cost sheet", "Side-by-side university comparison"],
    next: "~1–2 weeks",
  },
  {
    title: "Apply",
    text: "Send documents; we file your application.",
    handles: ["Document checklist", "Application filing", "University follow-up"],
    next: "~2–4 weeks",
  },
  {
    title: "Admission letter",
    text: "Receive your official letter and pay fees to the university.",
    handles: ["Letter checked with you", "Fees paid to the university's account", "Official invoice and receipt"],
    next: "~4–6 weeks",
  },
  {
    title: "Visa & travel",
    text: "We handle the visa, flights and pre-departure briefing.",
    handles: ["Visa file and embassy appointment", "Flight and travel planning", "Pre-departure briefing"],
    next: "Aug–Sep intake",
  },
  {
    title: "Fly & begin",
    text: "Land, settle in with our team, and start your MBBS.",
    handles: ["Airport pickup", "Hostel check-in", "On-ground support"],
  },
];

export const whyChoose = [
  { icon: "shield-check", title: "Only NMC-compliant universities", text: "Every university we recommend is checked against the NMC FMGL Regulations 2021." },
  { icon: "receipt", title: "Transparent costs", text: "A written six-year cost sheet: tuition, hostel, mess, visa and flights, with no hidden charges." },
  { icon: "landmark", title: "Fees paid to the university", text: "Tuition is paid directly to the university's official account against an official invoice." },
  { icon: "users", title: "Parents kept in the loop", text: "Parents are part of every decision and receive regular updates after departure." },
  { icon: "plane-landing", title: "On-ground support", text: "Airport pickup, hostel check-in and help whenever students need it." },
  { icon: "map-pin", title: "Local office in Indore", text: "Meet us in person at our Indore office: real people, real accountability." },
] as const;
