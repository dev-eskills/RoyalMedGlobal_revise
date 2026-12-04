"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Baby,
  BookOpen,
  Brain,
  ChevronDown,
  GraduationCap,
  HeartPulse,
  LayoutGrid,
  MapPin,
  Pill,
  Search,
  Stethoscope,
} from "lucide-react";
import { countries } from "@/data/countries";
import { stats } from "@/data/site";
import { cn } from "@/lib/format";
import Counter from "./Counter";
import { useActiveRect } from "@/lib/useActiveRect";
import Dropdown from "./Dropdown";
import { countryOptions, courseOptions } from "./selectOptions";
import ToothIcon from "./ToothIcon";

/** Background slides. Stock photos are credited on /credits (src/data/image-credits.ts). */
const slides = [
  { src: "/images/photos/hero-graduates-caps.webp", alt: "Graduates throwing their caps in the air" },
  { src: "/images/hero-campus.jpg", alt: "BITU campus, Bukhara" },
  { src: "/images/photos/hero-graduates-celebrate.webp", alt: "Graduates celebrating" },
  { src: "/images/photos/hero-doctors-hallway.webp", alt: "Young doctors walking through a hospital" },
  { src: "/images/photos/hero-lecture-hall.webp", alt: "Students in a lecture hall" },
];

/** Category tabs: Royal Med Global's own course areas. */
const categories = [
  { slug: "", label: "All", Icon: LayoutGrid },
  { slug: "mbbs", label: "MBBS / Medical", Icon: Stethoscope },
  { slug: "bds", label: "Dentistry", Icon: ToothIcon },
  { slug: "pharmacy", label: "Pharmacy", Icon: Pill },
  { slug: "nursing", label: "Nursing", Icon: HeartPulse },
  { slug: "pediatrics", label: "Pediatrics", Icon: Baby },
  { slug: "psychology", label: "Psychology", Icon: Brain },
];

const countryOpts = countryOptions();
const levelOpts = courseOptions();

/** One cell of the search bar: icon, field name, current value and a chevron. */
function HeroField({ icon, title, value, open }: { icon: React.ReactNode; title: string; value: string; open: boolean }) {
  return (
    <>
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface-2 text-muted md:size-9">{icon}</span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-primary">{title}</span>
        <span className="block truncate text-[13px] text-muted">{value}</span>
      </span>
      <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform duration-200", open && "rotate-180")} aria-hidden />
    </>
  );
}

const INTERVAL = 5000;

export default function Hero() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [course, setCourse] = useState("");
  const [country, setCountry] = useState("");
  const tabsRef = useRef<HTMLDivElement>(null);
  const bar = useActiveRect(tabsRef, course);

  const next = useCallback(() => setIndex((i) => (i + 1) % slides.length), []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(next, INTERVAL);
    return () => window.clearInterval(id);
  }, [next, index]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    const q = String(fd.get("q") ?? "").trim();
    const country = String(fd.get("country") ?? "");
    if (q) params.set("q", q);
    if (country) params.set("country", country);
    if (course) params.set("course", course);
    router.push(`/universities${params.size ? `?${params}` : ""}`);
  }

  return (
    <section className="relative isolate overflow-hidden bg-primary" aria-roledescription="carousel" aria-label="Find your university">
      {/* Background slides: cross-fade with a slow zoom */}
      {slides.map((s, i) => (
        <div
          key={s.src}
          aria-hidden={i !== index}
          className={cn("absolute inset-0 -z-20 transition-opacity duration-[1400ms] ease-in-out", i === index ? "opacity-100" : "opacity-0")}
        >
          <Image
            src={s.src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={cn("object-cover transition-transform duration-[6000ms] ease-linear", i === index ? "scale-105" : "scale-100")}
          />
        </div>
      ))}
      <div className="absolute inset-0 -z-10 bg-black/55" aria-hidden />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-black/40 to-transparent" aria-hidden />

      <div className="mx-auto flex min-h-[640px] max-w-[1370px] flex-col items-center px-4 pt-14 pb-6 text-center sm:px-6 md:min-h-[680px] md:pt-[104px]">
        {/* 1. Trust pill */}
        <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[13px] font-semibold text-white backdrop-blur-md">
          <GraduationCap className="size-4" aria-hidden /> Trusted by 500+ Future Doctors
        </p>

        {/* 2. Heading */}
        <h1 className="mt-5 animate-fade-up text-[32px] leading-[1.1] font-extrabold tracking-[-1px] text-white [animation-delay:90ms] sm:text-[52px] md:text-[60px] md:tracking-[-2.5px]">
          Find Your Perfect <span className="text-gradient text-shimmer">University</span>
        </h1>

        {/* 3. Subtitle */}
        <p className="mt-3 max-w-2xl animate-fade-up text-[15px] text-white/75 md:mt-4 [animation-delay:180ms] md:text-[19px]">
          Explore NMC-approved medical universities &amp; programs across {countries.length} countries
        </p>

        {/* 4. Search card */}
        <div className="mt-6 w-full max-w-[990px] animate-fade-up rounded-2xl bg-white p-3 md:mt-9 text-left shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)] [animation-delay:270ms] sm:p-4">
          <div ref={tabsRef} role="tablist" aria-label="Course category" className="no-scrollbar relative flex gap-1 overflow-x-auto md:justify-between">
            {categories.map(({ slug, label, Icon }) => {
              const active = course === slug;
              return (
                <button
                  key={slug || "all"}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCourse(slug)}
                  className="group relative flex min-w-[68px] shrink-0 flex-col items-center gap-1.5 px-1.5 pt-1 pb-2.5 md:min-w-[84px] md:flex-1 md:gap-2 md:pb-3"
                >
                  <span
                    className={cn(
                      "grid size-10 place-items-center rounded-xl transition-all duration-300 md:size-14",
                      active ? "bg-white text-primary shadow-[0_6px_16px_-6px_rgb(12_22_69/0.35)] ring-1 ring-line" : "bg-surface-2 text-primary group-hover:bg-white group-hover:shadow-soft",
                    )}
                  >
                    <Icon className="size-5 md:size-6" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className={cn("text-[11px] whitespace-nowrap transition md:text-[13px]", active ? "font-semibold text-primary" : "text-muted group-hover:text-primary")}>{label}</span>
                  {!bar && <span className={cn("absolute inset-x-4 bottom-0 h-[3px] rounded-full bg-primary transition-transform duration-300", active ? "scale-x-100" : "scale-x-0")} />}
                </button>
              );
            })}
            {bar && (
              <span
                aria-hidden
                className="absolute bottom-0 left-0 h-[3px] rounded-full bg-primary transition-[transform,width] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
                style={{ width: bar.w - 32, transform: `translateX(${bar.x + 16}px)` }}
              />
            )}
          </div>
          <div className="my-3 h-px bg-line" />

          <form onSubmit={onSubmit} role="search" className="flex flex-col gap-3 md:flex-row md:gap-0 md:overflow-hidden md:rounded-xl md:border md:border-line">
            <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-line md:flex md:flex-1 md:rounded-none md:border-0">
            <label className="col-span-2 flex flex-1 items-center gap-3 border-b border-line px-3 py-2.5 md:border-r md:border-b-0 md:px-4 md:py-3">
              <span className="grid size-8 shrink-0 md:size-9 place-items-center rounded-full bg-surface-2 text-muted"><Search className="size-4" aria-hidden /></span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-primary">University or Course</span>
                <input name="q" placeholder="Search colleges, universities..." className="w-full bg-transparent text-[13px] text-primary placeholder:text-muted focus:outline-none" />
              </span>
            </label>
            <Dropdown
              label="Country"
              name="country"
              value={country}
              onChange={setCountry}
              options={countryOpts}
              searchable
              searchPlaceholder="Search countries…"
              className="flex flex-1 items-center gap-2 border-r border-line px-3 py-2.5 text-left transition hover:bg-surface/70 md:gap-3 md:px-4 md:py-3"
              renderTrigger={(sel, open) => (
                <HeroField icon={<MapPin className="size-4" aria-hidden />} title="Country" value={sel && sel.value ? sel.label : "All"} open={open} />
              )}
            />
            <Dropdown
              label="Study level"
              value={course}
              onChange={setCourse}
              options={levelOpts}
              className="flex flex-1 items-center gap-2 px-3 py-2.5 text-left transition hover:bg-surface/70 md:gap-3 md:px-4 md:py-3"
              renderTrigger={(sel, open) => (
                <HeroField icon={<BookOpen className="size-4" aria-hidden />} title="Study level" value={sel && sel.value ? sel.label : "All"} open={open} />
              )}
            />
            </div>
            <button type="submit" className="mx-auto flex items-center justify-center gap-2 rounded-xl bg-accent px-12 py-3.5 text-sm font-bold tracking-wide text-white uppercase transition hover:bg-primary md:mx-0 md:rounded-none md:px-8 md:py-4">
              <Search className="size-4" aria-hidden /> Search
            </button>
          </form>
        </div>

        {/* 5. Stats (placeholders in src/data/site.ts) */}
        <dl className="mt-10 grid w-full max-w-[640px] grid-cols-4 gap-y-6 sm:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className="flex animate-fade-up flex-col-reverse items-center" style={{ animationDelay: `${380 + i * 80}ms` }}>
              <dt className="mt-1.5 text-[11px] text-white/55 md:text-xs">{s.label}</dt>
              <dd className="text-xl leading-none font-bold text-white md:text-[26px]">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>

        {/* Dots */}
        <div className="mt-auto flex items-center gap-2 pt-8" role="group" aria-label="Choose background slide">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show slide ${i + 1}`}
              aria-current={i === index}
              className={cn("h-2 rounded-full transition-all duration-500", i === index ? "w-8 bg-white" : "w-2 bg-white/40 hover:bg-white/70")}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
