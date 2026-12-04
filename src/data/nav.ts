import { countries, countryPath } from "./countries";
import { courses } from "./courses";

export type NavIcon =
  | "counselling"
  | "courses"
  | "universities"
  | "globe"
  | "eligibility"
  | "calculator"
  | "scale"
  | "abroad"
  | "users"
  | "admissions";

export type NavLink = { label: string; href: string; description?: string; icon?: NavIcon };

export type MegaMenu = {
  label: string;
  title: string;
  subtitle: string;
  /** Icon shown beside the panel title */
  icon: NavIcon;
  cta?: { label: string; href: string };
  /** Large cards (with icons) */
  cards?: NavLink[];
  /** Plain link grid (title + description) */
  links?: NavLink[];
  footerText?: string;
};

export type NavItem = { label: string; href: string } | MegaMenu;

export const mainNav: NavItem[] = [
  {
    label: "Let's Begin",
    title: "Let's Begin",
    subtitle: "Pick where you'd like to start your MBBS journey",
    icon: "admissions",
    cards: [
      { label: "Our Services", href: "/services", description: "Counselling to post-landing", icon: "counselling" },
      { label: "Courses", href: "/courses", description: "MBBS, BDS, Pharmacy & more", icon: "courses" },
      { label: "Universities", href: "/universities", description: "Verified partner universities", icon: "universities" },
      { label: "Countries", href: "/countries", description: "Compare study destinations", icon: "globe" },
    ],
    links: [
      { label: "NEET Eligibility Checker", href: "/tools/neet-eligibility", icon: "eligibility" },
      { label: "Cost Calculator", href: "/tools/cost-calculator", icon: "calculator" },
      { label: "Compare Universities", href: "/compare", icon: "scale" },
      { label: "MBBS India vs Abroad", href: "/mbbs-india-vs-abroad", icon: "abroad" },
      { label: "Parents' Corner", href: "/parents-corner", icon: "users" },
    ],
    footerText: "New here? Start with a free counselling call today.",
    cta: { label: "Book Free Counselling", href: "#counselling" },
  },
  {
    label: "Study MBBS",
    title: "Study MBBS Abroad",
    subtitle: "Country guides with fees, universities, visa steps and student life",
    icon: "globe",
    links: countries.map((c) => ({
      label: `MBBS in ${c.name}`,
      href: countryPath(c.slug),
      description: c.tagline,
    })),
  },
  {
    label: "Courses",
    title: "Courses",
    subtitle: "English-medium medical and health-science programmes abroad",
    icon: "courses",
    links: [
      ...courses.map((c) => ({ label: c.name, href: `/courses/${c.slug}`, description: `${c.duration} · ${c.summary}` })),
      { label: "All courses", href: "/courses", description: "Compare durations, eligibility and careers" },
    ],
  },
  { label: "Blogs", href: "/blogs" },
  { label: "About Us", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
