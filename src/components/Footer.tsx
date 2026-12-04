import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, Globe2, Languages, Mail, MapPin, Navigation, Phone, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import CookieSettingsLink from "./CookieSettingsLink";
import Flag from "./Flag";
import Reveal from "./Reveal";
import { OpenLeadModalButton } from "./LeadModal";
import FooterColumn from "./footer/FooterColumn";
import NewsletterForm from "./footer/NewsletterForm";
import BackToTop from "./footer/BackToTop";
import { countries, countryPath } from "@/data/countries";
import { fullAddress, primaryPhone, site, whatsappLink } from "@/data/site";
import { FacebookIcon, InstagramIcon, LinkedinIcon, WhatsAppIcon, YoutubeIcon } from "./BrandIcons";

const quickLinks = [
  { label: "Universities", href: "/universities" },
  { label: "Courses", href: "/courses" },
  { label: "Compare universities", href: "/compare" },
  { label: "NEET eligibility checker", href: "/tools/neet-eligibility" },
  { label: "Cost calculator", href: "/tools/cost-calculator" },
  { label: "MBBS India vs Abroad", href: "/mbbs-india-vs-abroad" },
  { label: "Blogs", href: "/blogs" },
  { label: "Gallery", href: "/gallery" },
];

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Our services", href: "/services" },
  { label: "Parents' corner", href: "/parents-corner" },
  { label: "Contact", href: "/contact" },
  { label: "Photo credits", href: "/credits" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookie policy", href: "/cookie-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
];

const socials = [
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "YouTube", href: site.social.youtube, Icon: YoutubeIcon },
  { label: "LinkedIn", href: site.social.linkedin, Icon: LinkedinIcon },
];

const badges = [
  { label: "WHO-listed universities", Icon: Globe2 },
  { label: "NMC-compliant guidance", Icon: ShieldCheck },
  { label: "English-medium programmes", Icon: Languages },
];

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
const linkCls = "footer-link inline-flex items-center gap-2 py-1 text-sm text-white/65 transition-colors hover:text-white";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-primary pt-12 pb-28 text-white/70 md:pt-16 md:pb-0">
      {/* Soft background: dotted grid fading out + two glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1.2px)] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_60%,transparent)] [background-size:22px_22px]" />
        <div className="absolute -top-20 -right-40 size-[520px] rounded-full bg-[#16235E] blur-3xl" />
        <div className="absolute bottom-0 -left-40 size-[420px] rounded-full bg-gold/[0.06] blur-3xl" />
      </div>

      {/* ---------- 1. CTA card (inside the footer, so no page-dependent strip above it) ---------- */}
      <div className="container-x relative">
        <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1B2A74] via-[#121D5A] to-primary p-6 shadow-[0_30px_60px_-25px_rgb(12_22_69/0.6)] ring-1 ring-white/10 sm:p-8 lg:px-12 lg:py-10">
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgb(255_255_255/0.035)_0_1px,transparent_1px_14px)]" aria-hidden />
          <div className="pointer-events-none absolute -top-16 -right-10 size-64 rounded-full bg-gold/15 blur-3xl" aria-hidden />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-gold uppercase">Free counselling</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-balance text-white sm:text-3xl">
                Ready to become a doctor? <span className="text-gold">Get free counselling today.</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm text-white/70">Talk to a counsellor about your NEET score, budget and the right NMC-compliant university. No fees, no pressure.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0 lg:justify-end">
              <OpenLeadModalButton source="Footer CTA" className="btn-gold">
                Book free counselling <ArrowRight className="size-4" aria-hidden />
              </OpenLeadModalButton>
              <a
                href={whatsappLink("Hi Royal Med Global, I'd like free counselling for MBBS abroad.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                <WhatsAppIcon className="size-4 text-[#25d366]" /> WhatsApp
              </a>
              <a href={`tel:${primaryPhone.tel}`} className="inline-flex items-center justify-center gap-2 px-2 py-3 text-sm font-semibold text-white hover:text-gold">
                <Phone className="size-4 text-gold" aria-hidden /> {primaryPhone.label}
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ---------- 2. Main grid ---------- */}
      <div className="container-x relative grid gap-x-8 gap-y-2 pt-14 pb-10 md:grid-cols-2 md:gap-y-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.35fr] lg:pt-16">
        <Reveal className="pb-6 md:col-span-2 md:pb-0 lg:col-span-1">
          <Link href="/" aria-label={`${site.name} home`} className="inline-block">
            <Logo light />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
            Honest, Indore-based guidance for Indian students who want to become doctors through NMC-compliant medical universities abroad.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="What we stand for">
            {badges.map(({ label, Icon }) => (
              <li key={label} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-white/80">
                <Icon className="size-3.5 text-gold" aria-hidden /> {label}
              </li>
            ))}
          </ul>
          {/* TODO(client): social URLs in src/data/site.ts are placeholders */}
          <ul className="mt-6 flex gap-2" aria-label="Social media">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition duration-200 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-primary"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={60}>
          <FooterColumn title="Study MBBS in">
            <ul className="mt-3 space-y-1.5 md:mt-4">
              {countries.map((c) => (
                <li key={c.slug}>
                  <Link href={countryPath(c.slug)} className={linkCls}>
                    <Flag slug={c.slug} /> <span>{c.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </FooterColumn>
        </Reveal>

        <Reveal delay={120}>
          <FooterColumn title="Quick links">
            <ul className="mt-3 space-y-1.5 md:mt-4">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    <span>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </FooterColumn>
        </Reveal>

        <Reveal delay={180}>
          <FooterColumn title="Company">
            <ul className="mt-3 space-y-1.5 md:mt-4">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    <span>{l.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <CookieSettingsLink className={linkCls} />
              </li>
            </ul>
          </FooterColumn>
        </Reveal>

        <Reveal delay={240} className="pt-6 md:pt-0">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
            <span className="h-3.5 w-[3px] rounded-full bg-gold" aria-hidden />
            Visit or call us
          </h3>
          <address className="mt-4 space-y-3.5 text-sm not-italic">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <span className="text-white/70">{fullAddress}</span>
            </p>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`} className="flex items-center gap-3 text-white/80 transition hover:text-white">
                <Phone className="size-4 shrink-0 text-gold" aria-hidden /> {p.label}
              </a>
            ))}
            <a
              href={whatsappLink("Hi Royal Med Global, I have a question about MBBS abroad.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white/80 transition hover:text-white"
            >
              <WhatsAppIcon className="size-4 shrink-0 text-[#25d366]" /> WhatsApp us
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all text-white/80 transition hover:text-white">
              <Mail className="size-4 shrink-0 text-gold" aria-hidden /> {site.email}
            </a>
            {/* TODO(client): confirm office hours (site.hours in src/data/site.ts) */}
            <p className="flex items-center gap-3 text-white/70">
              <Clock className="size-4 shrink-0 text-gold" aria-hidden /> {site.hours}
            </p>
          </address>
          <a
            href={directions}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-semibold text-white transition hover:border-gold/60 hover:bg-white/5"
          >
            <Navigation className="size-3.5 text-gold" aria-hidden /> Get directions
          </a>
        </Reveal>
      </div>

      {/* ---------- 3. Updates row ---------- */}
      <div className="container-x relative">
        <div className="footer-divider" aria-hidden />
        <Reveal className="grid items-center gap-5 py-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-gold/15 text-gold">
              <BadgeCheck className="size-5" aria-hidden />
            </span>
            <div>
              <h2 className="text-lg font-bold text-white">Get NMC updates &amp; admission alerts</h2>
              <p className="mt-1 text-sm text-white/60">Rule changes, intake dates and seat availability, a few emails a year. No spam.</p>
            </div>
          </div>
          <NewsletterForm />
        </Reveal>
        <div className="footer-divider" aria-hidden />
      </div>

      {/* ---------- 4. Bottom bar ---------- */}
      <div className="container-x relative space-y-4 py-6 text-xs leading-relaxed text-white/50">
        <p>
          <strong className="text-white/70">Disclaimer:</strong> {site.disclaimer}
        </p>
        <div className="flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
          <p>
            © {year} {site.name}. All rights reserved. <span className="mx-1 text-white/25">·</span> Made in India
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
