"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Baby,
  BadgeCheck,
  BookOpen,
  Brain,
  ChevronDown,
  GraduationCap,
  HeartPulse,
  Languages,
  LayoutGrid,
  MapPin,
  Pill,
  Search,
  Stethoscope,
  Wallet,
} from "lucide-react";
import { countries } from "@/data/countries";
import { mbbsCourse, universities } from "@/data/universities";
import { stats } from "@/data/site";
import { cn, groupDigits } from "@/lib/format";
import { useActiveRect } from "@/lib/useActiveRect";
import Counter from "./Counter";
import Dropdown from "./Dropdown";
import HeroSlideshow from "./HeroSlideshow";
import { countryOptions, courseOptions } from "./selectOptions";
import ToothIcon from "./ToothIcon";

const countFor = (slug: string) =>
  slug ? universities.filter((u) => u.courses.some((c) => c.course === slug)).length : universities.length;

/** Category tabs: Royal Med Global's own course areas, with university counts. */
const categories = [
  { slug: "", label: "All", Icon: LayoutGrid },
  { slug: "mbbs", label: "MBBS", Icon: Stethoscope },
  { slug: "bds", label: "Dentistry", Icon: ToothIcon },
  { slug: "pharmacy", label: "Pharmacy", Icon: Pill },
  { slug: "nursing", label: "Nursing", Icon: HeartPulse },
  { slug: "pediatrics", label: "Pediatrics", Icon: Baby },
  { slug: "psychology", label: "Psychology", Icon: Brain },
].map((c) => ({ ...c, count: countFor(c.slug) }));

/** Quick searches under the bar. */
const popular = [
  { label: "MBBS in Uzbekistan", href: "/universities?country=uzbekistan&course=mbbs" },
  { label: "MBBS in Russia", href: "/universities?country=russia&course=mbbs" },
  { label: "Under ₹20 lakh tuition", href: "/universities?fee=0-3000" },
  { label: "NMC-compliant", href: "/universities?nmc=1" },
];

/** Floating facts, taken from the flagship partner's data (BITU). */
const flagship = universities.find((u) => u.featured);
const flagshipFee = flagship ? mbbsCourse(flagship)?.tuitionPerYearUSD : null;
const facts = [
  { text: "WHO listed · NMC recognised", sub: flagship?.shortName ?? "Partner university", icon: <BadgeCheck className="size-4" />, pos: "left-[2.5%] top-[19%]" },
  { text: "No IELTS required", sub: `${flagship?.shortName ?? "Partner"} admissions`, icon: <Languages className="size-4" />, pos: "right-[2.5%] top-[31%]" },
  ...(flagshipFee
    ? [{ text: `MBBS from USD ${groupDigits(flagshipFee)}/yr`, sub: `Tuition at ${flagship?.shortName}`, icon: <Wallet className="size-4" />, pos: "left-[3%] top-[71%]" }]
    : []),
];

/** Example searches typed into the empty University field. */
const examples = ["Bukhara Innovative University", "Tbilisi State Medical University", "Kazan Federal University", "MBBS in Kyrgyzstan"];

const countryOpts = countryOptions();
const levelOpts = courseOptions();

/** Segment of the search bar: icon chip, label above, value below. */
function Segment({ icon, chip, title, value, open }: { icon: React.ReactNode; chip: string; title: string; value: string; open?: boolean }) {
  return (
    <>
      <span
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-200",
          open ? "bg-gold text-primary" : chip,
        )}
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] font-bold tracking-wide text-primary/60 uppercase">{title}</span>
        <span className="block truncate text-sm font-semibold text-primary">{value}</span>
      </span>
      {open !== undefined && (
        <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform duration-200", open && "rotate-180")} aria-hidden />
      )}
    </>
  );
}

const segmentCls =
  "flex min-h-14 w-full items-center gap-3 rounded-2xl px-3 py-2 text-left transition duration-200 hover:bg-white/70 aria-expanded:bg-white aria-expanded:shadow-[0_8px_24px_-10px_rgb(12_22_69/0.35)] focus-visible:outline-2 focus-visible:outline-accent md:rounded-full md:px-4";

export default function Hero() {
  const router = useRouter();
  const [course, setCourse] = useState("");
  const [country, setCountry] = useState("");
  const [hovering, setHovering] = useState(false);
  const [focused, setFocused] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const pill = useActiveRect(tabsRef, course);
  const sectionRef = useRef<HTMLElement>(null);
  const raf = useRef(0);
  const [typing, setTyping] = useState(true);
  const [typed, setTyped] = useState("");

  // Typed placeholder: starts after mount (hydration-safe), stops on focus or reduced motion.
  useEffect(() => {
    if (!typing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ex = 0;
    let n = 0;
    let dir = 1;
    let id = 0;
    const step = () => {
      const word = examples[ex];
      n += dir;
      setTyped(word.slice(0, n));
      let wait = dir > 0 ? 70 : 30;
      if (n >= word.length) {
        dir = -1;
        wait = 1800;
      } else if (n <= 0) {
        dir = 1;
        ex = (ex + 1) % examples.length;
        wait = 400;
      }
      id = window.setTimeout(step, wait);
    };
    id = window.setTimeout(step, 1200);
    return () => window.clearTimeout(id);
  }, [typing]);

  // Pointer parallax: background drifts against the cursor, content slightly with it.
  // Written to CSS variables directly (no re-render); off for touch and reduced motion.
  const onParallax = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || hovering) return;
    const el = sectionRef.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
      el.style.setProperty("--py", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    });
  };
  const resetParallax = () => {
    const el = sectionRef.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    const q = String(fd.get("q") ?? "").trim();
    if (q) params.set("q", q);
    if (country) params.set("country", country);
    if (course) params.set("course", course);
    router.push(`/universities${params.size ? `?${params}` : ""}`);
  }

  // Pause the slideshow while the visitor uses the search card (focus also covers
  // the dropdown panels, which are React children rendered in a portal).
  const onBlurCard = () =>
    window.setTimeout(() => {
      const a = document.activeElement;
      setFocused(!!a && (cardRef.current?.contains(a) || !!a.closest("[data-dropdown-panel]")));
    }, 0);

  const countryLabel = countryOpts.find((o) => o.value === country && o.value)?.label ?? "All countries";
  const levelLabel = levelOpts.find((o) => o.value === course && o.value)?.label ?? "All levels";

  return (
    <section
      ref={sectionRef}
      onPointerMove={onParallax}
      onPointerLeave={resetParallax}
      className="group/hero relative isolate overflow-hidden bg-primary"
      aria-label="Find your university"
    >
      <HeroSlideshow paused={hovering || focused} />
      <div className="absolute inset-0 -z-10 bg-black/55" aria-hidden />
      {/* Soft vignette, and a navy fade at the bottom into the next section */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_75%_65%_at_50%_42%,transparent_45%,rgb(0_0_0/0.42)_100%)]" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent" aria-hidden />

      {/* Floating glass facts (desktop, from partner university data) */}
      <div className="hero-parallax-fg pointer-events-none absolute inset-0 hidden xl:block" aria-hidden>
        {facts.map((f, i) => (
          <span
            key={f.text}
            className={cn(
              "hero-float absolute flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-3.5 py-2.5 text-left text-[13px] font-semibold text-white shadow-[0_12px_30px_-12px_rgb(0_0_0/0.5)] backdrop-blur-md",
              f.pos,
            )}
            style={{ animationDelay: `${-i * 1.7}s` }}
          >
            <span className="grid size-7 place-items-center rounded-lg bg-gold/90 text-primary">{f.icon}</span>
            <span>
              {f.text}
              <span className="block text-[10px] font-medium text-white/60">{f.sub}</span>
            </span>
          </span>
        ))}
      </div>

      <div className="hero-parallax-fg mx-auto flex min-h-[640px] max-w-[1370px] flex-col items-center px-4 pt-12 pb-6 text-center sm:px-6 md:min-h-[700px] md:pt-[96px]">
        {/* 1. Trust pill */}
        <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[13px] font-semibold text-white backdrop-blur-md">
          <GraduationCap className="size-4" aria-hidden /> Trusted by 500+ Future Doctors
        </p>

        {/* 2. Heading */}
        <h1 className="mt-5 text-[34px] leading-[1.08] font-extrabold tracking-[-1px] text-white sm:text-[52px] md:text-[62px] md:tracking-[-2.5px]">
          {["Find", "Your", "Perfect"].map((w, i) => (
            <span key={w} className="hero-word-mask">
              <span className="hero-word" style={{ animationDelay: `${120 + i * 90}ms` }}>
                {w}
              </span>{" "}
            </span>
          ))}
          <span className="hero-word-mask relative">
            <span className="hero-word text-gold-metal" style={{ animationDelay: "390ms" }}>
              University
            </span>
            <svg className="gold-swoosh pointer-events-none absolute -bottom-1.5 left-[4%] h-3 w-[92%] md:-bottom-2.5 md:h-4" viewBox="0 0 300 16" fill="none" preserveAspectRatio="none" aria-hidden>
              <path d="M3 11.5C62 4.5 150 2.5 297 7.5" stroke="url(#gold-swoosh)" strokeWidth="3.2" strokeLinecap="round" pathLength={1} />
              <defs>
                <linearGradient id="gold-swoosh" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="0" stopColor="#C8961E" />
                  <stop offset=".5" stopColor="#FFE8A3" />
                  <stop offset="1" stopColor="#F9BD24" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </h1>

        {/* 3. Subtitle */}
        <p className="mt-3 max-w-2xl animate-fade-up text-[15px] text-white/75 md:mt-4 [animation-delay:180ms] md:text-[19px]">
          Explore NMC-approved medical universities &amp; programs across {countries.length} countries
        </p>

        {/* 4. Search card (glass) */}
        <div
          ref={cardRef}
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          onFocus={() => setFocused(true)}
          onBlur={onBlurCard}
          className="relative mt-6 w-full max-w-[990px] animate-fade-up overflow-hidden rounded-[24px] bg-white/[0.92] p-2.5 ring-1 ring-white/50 text-left shadow-[0_30px_70px_-24px_rgb(0_0_0/0.6),0_2px_8px_rgb(12_22_69/0.12)] backdrop-blur-xl [animation-delay:270ms] sm:p-3 md:mt-9"
        >

          {/* Course tabs: segmented pill bar */}
          <div className="relative">
            <div
              ref={tabsRef}
              role="tablist"
              aria-label="Course category"
              className="no-scrollbar relative flex snap-x gap-1 overflow-x-auto scroll-px-2 rounded-full bg-surface-2/80 p-1 [mask-image:linear-gradient(to_right,transparent,black_14px,black_calc(100%-14px),transparent)] md:[mask-image:none]"
            >
              {pill && (
                <span
                  aria-hidden
                  className="absolute top-0 left-0 rounded-full bg-primary shadow-[0_6px_16px_-6px_rgb(12_22_69/0.6)] transition-[transform,width] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                  style={{ width: pill.w, height: pill.h, transform: `translate(${pill.x}px, ${pill.y}px)` }}
                />
              )}
              {categories.map(({ slug, label, Icon, count }) => {
                const active = course === slug;
                return (
                  <button
                    key={slug || "all"}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCourse(slug)}
                    className={cn(
                      "relative flex min-h-10 shrink-0 snap-start items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-300 md:flex-1 md:justify-center",
                      active
                        ? pill
                          ? "text-white"
                          : "bg-primary text-white"
                        : "text-muted hover:bg-white/80 hover:text-primary",
                    )}
                  >
                    <Icon className="size-4" strokeWidth={1.8} aria-hidden />
                    {label}
                    {count > 0 && (
                      <span
                        className={cn(
                          "rounded-full px-1.5 text-[10px] leading-4 font-bold tabular-nums transition-colors duration-300",
                          active ? "bg-white/15 text-white" : "bg-white text-primary/60",
                        )}
                      >
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search bar */}
          <form onSubmit={onSubmit} role="search" className="mt-2.5">
            <div className="flex flex-col gap-1.5 rounded-[18px] border border-line bg-surface-2/70 p-1.5 md:flex-row md:items-center md:gap-0 md:rounded-full md:p-1.5">
              <label className="group/q flex min-h-14 flex-1 cursor-text items-center gap-3 rounded-2xl px-3 py-2 transition duration-200 focus-within:bg-white focus-within:shadow-[0_8px_24px_-10px_rgb(12_22_69/0.35)] hover:bg-white/70 md:rounded-full md:px-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-200 group-focus-within/q:bg-gold group-focus-within/q:text-primary">
                  <Search className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold tracking-wide text-primary/60 uppercase">University or course</span>
                  <input
                    name="q"
                    placeholder={(typing && typed) || "Search colleges, universities…"}
                    onFocus={() => setTyping(false)}
                    onBlur={(e) => setTyping(!e.currentTarget.value)}
                    aria-label="University or course"
                    className="w-full bg-transparent text-sm font-semibold text-primary placeholder:font-normal placeholder:text-muted focus:outline-none"
                  />
                </span>
              </label>
              <span className="hidden h-8 w-px shrink-0 bg-line md:block" aria-hidden />
              <div className="md:flex-1">
                <Dropdown
                  label="Country"
                  value={country}
                  onChange={setCountry}
                  options={countryOpts}
                  searchable
                  searchPlaceholder="Search countries…"
                  className={segmentCls}
                  renderTrigger={(_, open) => (
                    <Segment icon={<MapPin className="size-4" aria-hidden />} chip="bg-accent/10 text-accent" title="Country" value={countryLabel} open={open} />
                  )}
                />
              </div>
              <span className="hidden h-8 w-px shrink-0 bg-line md:block" aria-hidden />
              <div className="md:flex-1">
                <Dropdown
                  label="Study level"
                  value={course}
                  onChange={setCourse}
                  options={levelOpts}
                  className={segmentCls}
                  renderTrigger={(_, open) => (
                    <Segment icon={<BookOpen className="size-4" aria-hidden />} chip="bg-accent/10 text-accent" title="Study level" value={levelLabel} open={open} />
                  )}
                />
              </div>
              <button
                type="submit"
                className="relative flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-accent to-[#2448d8] px-7 text-sm font-bold tracking-wide text-white uppercase shadow-[0_10px_24px_-8px_rgb(0_29_165/0.7)] transition duration-200 hover:shadow-[0_14px_32px_-8px_rgb(0_29_165/0.9)] hover:brightness-110 active:scale-[0.97] md:my-[-2px] md:mr-[-2px] md:min-h-14 md:px-8"
              >
                <Search className="size-4" aria-hidden /> Search
              </button>
            </div>
          </form>

          {/* Popular quick searches */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 px-1 pb-0.5">
            <span className="mr-1 text-xs font-semibold text-muted">Popular:</span>
            {popular.map((p) => (
              <Link
                key={p.href}
                href={p.href}
                className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-primary transition duration-200 hover:-translate-y-px hover:border-gold hover:bg-gold/10 active:scale-95"
              >
                {p.label}
              </Link>
            ))}
          </div>
        </div>

        {/* 5. Stats (placeholders in src/data/site.ts) */}
        <dl className="mt-8 grid w-full max-w-[680px] animate-fade-up grid-cols-4 divide-x divide-white/15 rounded-2xl border border-white/15 bg-white/[0.07] py-3.5 shadow-[0_16px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-md [animation-delay:420ms] md:mt-10 md:py-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse items-center px-1">
              <dt className="mt-1.5 text-[10px] leading-tight text-white/65 sm:text-[11px] md:text-xs">{s.label}</dt>
              <dd className="text-lg leading-none font-bold text-gold sm:text-xl md:text-[26px]">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>

        {/* Space for the slideshow's progress dots */}
        <div className="mt-auto h-10 pt-8 md:h-24" aria-hidden />
      </div>

      {/* Scroll cue */}
      <a
        href="#career-paths"
        aria-label="Scroll to explore"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-semibold tracking-[0.2em] text-white/60 uppercase transition hover:text-white md:flex"
      >
        <span className="flex h-8 w-5 justify-center rounded-full border-2 border-current pt-1.5">
          <span className="hero-wheel h-1.5 w-1 rounded-full bg-current" />
        </span>
      </a>
    </section>
  );
}
