import Logo from "./Logo";
import CookieSettingsLink from "./CookieSettingsLink";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { countries, countryPath } from "@/data/countries";
import { fullAddress, site } from "@/data/site";
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "./BrandIcons";

const quickLinks = [
  { label: "About us", href: "/about" },
  { label: "Our services", href: "/services" },
  { label: "Universities", href: "/universities" },
  { label: "Courses", href: "/courses" },
  { label: "Blogs", href: "/blogs" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const tools = [
  { label: "NEET eligibility checker", href: "/tools/neet-eligibility" },
  { label: "Cost calculator", href: "/tools/cost-calculator" },
  { label: "Compare universities", href: "/compare" },
  { label: "MBBS India vs Abroad", href: "/mbbs-india-vs-abroad" },
  { label: "Parents' corner", href: "/parents-corner" },
];

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "YouTube", href: site.social.youtube, Icon: YoutubeIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedinIcon },
];

export default function Footer() {
  return (
    <footer className="bg-primary pb-28 text-white/70 md:pb-0">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Honest guidance for Indian students who want to become doctors through NMC-compliant medical universities abroad, from Indore to the world.
          </p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid size-10 place-items-center rounded-full bg-white/5 text-white transition hover:bg-accent"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-sm font-semibold text-white">Quick links</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold text-white">Study MBBS in</h3>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {countries.map((c) => (
              <li key={c.slug}><Link href={countryPath(c.slug)} className="hover:text-white">{c.name}</Link></li>
            ))}
          </ul>
          <h3 className="mt-8 text-sm font-semibold text-white">Free tools</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {tools.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-sm font-semibold text-white">Visit or call us</h3>
          <ul className="mt-4 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <span>{fullAddress}</span>
            </li>
            {site.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="flex gap-3 hover:text-white">
                  <Phone className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /> {p.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-white">
                <Mail className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /> {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /> {site.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x space-y-3 py-6 text-xs leading-relaxed text-white/50">
          <p>
            <strong className="text-white/70">Disclaimer:</strong> {site.disclaimer}
          </p>
          <div className="flex flex-col gap-3 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <p>© {site.name}. All rights reserved.</p>
            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
              {[["Privacy Policy", "/privacy-policy"], ["Cookie Policy", "/cookie-policy"], ["Terms", "/terms"], ["Disclaimer", "/disclaimer"], ["Photo credits", "/credits"]].map(([l, h]) => (
                <li key={h}><Link href={h} className="inline-block py-2 hover:text-white">{l}</Link></li>
              ))}
              <li><CookieSettingsLink className="py-2 hover:text-white" /></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
