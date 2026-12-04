export const site = {
  name: "Royal Med Global",
  legalName: "Royal Med Global",
  tagline: "MBBS Abroad Admissions, Done Right",
  description:
    "Royal Med Global is an Indore-based admissions consultancy guiding Indian students to study MBBS, BDS and allied health courses at NMC-compliant universities abroad: counselling, admission, visa, travel and on-ground support.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://royalmedglobal.in",
  logo: "/logo.svg",
  ogImage: "/images/hero-campus.jpg",
  admissionsNotice: "Admissions open for the 2027 intake: limited seats at partner universities",
  phones: [
    { label: "+91 92512 13136", tel: "+919251213136", wa: "919251213136" },
    { label: "+91 89828 88882", tel: "+918982888882", wa: "918982888882" },
  ],
  email: "royalmedglobal@gmail.com",
  address: {
    line1: "Office No. 100, Shri Nagar Colony Main",
    line2: "101 Nikhil Apartment, Near Anand Bazar Square",
    city: "Indore",
    region: "Madhya Pradesh",
    postalCode: "452018",
    country: "IN",
  },
  hours: "Mon–Sat, 10:00 AM – 7:00 PM",
  mapQuery: "Nikhil Apartment, Anand Bazar Square, Shri Nagar Colony, Indore 452018",
  // TODO(client): replace the placeholder social URLs with the real profiles.
  social: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
  },
  disclaimer:
    "Royal Med Global is an independent education consultancy. We are not a university and do not award degrees. University fees, exchange rates and costs shown on this website are indicative and subject to change; please confirm current figures with our counsellors and the university before paying.",
} as const;

/**
 * Headline numbers shown in the hero, "Why choose us" and About page.
 * TODO(client): these are PLACEHOLDERS. Replace with your real, verifiable numbers.
 */
export const stats = [
  { value: 500, suffix: "+", label: "Students Guided" },
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 15, suffix: "+", label: "Universities" },
  { value: 7, suffix: "", label: "Countries" },
] as const;

export const primaryPhone = site.phones[0];

export function whatsappLink(message: string, phone = primaryPhone.wa) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city} ${site.address.postalCode}`;
