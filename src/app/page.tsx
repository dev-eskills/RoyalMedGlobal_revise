import Image from "next/image";
import Link from "next/link";
import { photo } from "@/data/image-credits";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Calculator,
  CheckCircle2,
  FileCheck,
  Globe2,
  Landmark,
  ListChecks,
  MapPin,
  MessagesSquare,
  Phone,
  Plane,
  PlaneLanding,
  Receipt,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { stats } from "@/data/site";
import { courses } from "@/data/courses";
import { universities, universitiesInCountry } from "@/data/universities";
import { countries } from "@/data/countries";
import { blogs } from "@/data/blogs";
import { homeFaqs } from "@/data/faqs";
import { journeySteps, whyChoose } from "@/data/services";
import Hero from "@/components/Hero";
import Counter from "@/components/Counter";
import Slider from "@/components/Slider";
import ServicesTabs from "@/components/ServicesTabs";
import Testimonials from "@/components/Testimonials";
import CtaBand from "@/components/CtaBand";
import CourseIcon from "@/components/CourseIcon";
import JsonLd from "@/components/JsonLd";
import { BlogCard, CountryCard, UniversityCard } from "@/components/cards";
import { FaqList, SectionHeading } from "@/components/ui";
import { OpenLeadModalButton } from "@/components/LeadModal";
import { faqJsonLd } from "@/lib/seo";
import Reveal from "@/components/Reveal";

const whyIcons = {
  "shield-check": ShieldCheck,
  receipt: Receipt,
  landmark: Landmark,
  users: Users,
  "plane-landing": PlaneLanding,
  "map-pin": MapPin,
} as const;

const whyBg = photo("hero-doctors-hallway");

const statIcons = [Users, Award, Landmark, Globe2];
const journeyIcons = [Search, ListChecks, MessagesSquare, FileCheck, Plane, MapPin];
const journeyTints = [
  "from-indigo-50 to-blue-50/40",
  "from-violet-50 to-purple-50/40",
  "from-amber-50 to-orange-50/40",
  "from-emerald-50 to-teal-50/40",
  "from-rose-50 to-pink-50/40",
  "from-sky-50 to-indigo-50/40",
];

export default function HomePage() {
  const featured = [...universities].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  return (
    <>
      <Hero />

      {/* ---------------- CAREER PATHS ---------------- */}
      <section className="section bg-surface" id="career-paths">
        <div className="container-x">
          <SectionHeading eyebrow="Career paths" title="Select your future goal." text="Discover partner universities based on the course you want to study." />
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {courses.map((c, i) => {
              const count = universities.filter((u) => u.courses.some((x) => x.course === c.slug)).length;
              return (
                <Reveal key={c.slug} variant="rise" delay={150 + i * 70} className="h-full"><Link
                  href={`/courses/${c.slug}`}
                  className="career-tile group card card-hover flex h-full flex-col items-center px-4 py-8 text-center"
                >
                  <span className="career-icon -m-3 rounded-2xl p-3 text-primary">
                    <CourseIcon name={c.icon} className="size-10" />
                  </span>
                  <span className="mt-4 text-sm font-bold text-primary">{c.shortName}</span>
                  <span className="career-meta mt-1 text-[11px] text-muted">{count} {count === 1 ? "university" : "universities"}</span>
                </Link></Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- FEATURED UNIVERSITIES ---------------- */}
      <section className="section">
        <div className="container-x">
          <Slider
            label="Featured universities"
            rows={2}
            viewAll={{ href: "/universities" }}
            header={<SectionHeading eyebrow="Explore" title={<>Featured <em>Universities</em></>} />}
          >
            {featured.map((u) => (
              <UniversityCard key={u.slug} u={u} />
            ))}
          </Slider>
        </div>
      </section>

      {/* ---------------- WHY CHOOSE ---------------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-[#0A1F7A] to-accent py-16 text-white md:py-24">
        <svg className="absolute inset-x-0 top-6 w-full text-white/15" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" aria-hidden>
          <path d="M0 50 C 240 0, 480 80, 720 40 S 1200 0, 1440 45" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
          <path d="M0 60 C 300 20, 520 90, 760 50 S 1180 10, 1440 60" stroke="currentColor" strokeWidth="1" />
          <circle cx="380" cy="34" r="3" fill="#F9BD24" />
          <circle cx="1060" cy="22" r="3" fill="#F9BD24" />
        </svg>
        <Image
          src={whyBg.src}
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={whyBg.blurDataURL}
          className="object-cover opacity-[0.12] mix-blend-luminosity"
        />
        <div className="absolute -bottom-40 -left-40 size-96 rounded-full bg-accent/40 blur-3xl" aria-hidden />
        <div className="container-x relative">
          <SectionHeading
            light
            align="center"
            eyebrow="Why choose Royal Med Global?"
            title={<>Indore&apos;s Trusted MBBS Abroad Partner, <em>From Counselling to Graduation</em></>}
            text="One team for university selection, admission, documents, visa, travel and on-ground support, for students and their parents."
          />
          <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((s, i) => {
              const Icon = statIcons[i];
              return (
                <Reveal delay={i * 80} key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur transition hover:-translate-y-1 hover:bg-white/10">
                  <span className="mx-auto grid size-10 place-items-center rounded-xl bg-white/10 text-gold"><Icon className="size-5" aria-hidden /></span>
                  <dd className="mt-3 text-3xl font-bold text-gold"><Counter value={s.value} suffix={s.suffix} /></dd>
                  <dt className="mt-1 text-xs text-white/70">{s.label}</dt>
                </Reveal>
              );
            })}
          </dl>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((w, i) => {
              const Icon = whyIcons[w.icon];
              return (
                <Reveal delay={(i % 3) * 80} key={w.title} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:bg-white/10">
                  <Icon className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden />
                  <div>
                    <h3 className="text-sm font-bold">{w.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/65">{w.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-10 text-center">
            <OpenLeadModalButton source="Why section" className="btn-gold">
              <Phone className="size-4" aria-hidden /> Let&apos;s Connect: Free Counselling
            </OpenLeadModalButton>
          </Reveal>
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      <section className="section bg-surface" id="services">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Service offering" title={<>Everything You Need, <em>We&apos;ve Got It Covered</em></>} text="From the first call to your final year: one accountable team." />
          <Reveal className="mt-10">
            <ServicesTabs />
          </Reveal>
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className="section bg-surface pt-0 md:pt-0">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="How it works" title={<>Your Journey with <em>Royal Med Global</em></>} text="Everything you need, covered step by step." />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {journeySteps.map((s, i) => {
              const Icon = journeyIcons[i];
              return (
                <Reveal as="li" delay={(i % 3) * 80}
                  key={s.title}
                  className={`group relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br ${journeyTints[i]} p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-lift`}
                >
                  <span className="journey-line absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-gold to-accent" style={{ transitionDelay: `${0.25 + i * 0.15}s` }} aria-hidden />
                  <span className="pointer-events-none absolute -top-3 right-3 text-[88px] leading-none font-extrabold text-primary/[0.05] transition group-hover:text-primary/10" aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold-dark">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="journey-step mt-4 inline-block rounded-full bg-gold/20 px-2.5 py-0.5 text-[10px] font-bold text-gold-dark">Step {String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 text-lg font-bold text-primary">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{s.text}</p>
                  {i === journeySteps.length - 1 && (
                    <OpenLeadModalButton source="Journey" className="btn-gold mt-4 px-4 py-2 text-xs">
                      Start Your Journey <ArrowRight className="size-3.5" aria-hidden />
                    </OpenLeadModalButton>
                  )}
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ---------------- COUNTRIES ---------------- */}
      <section className="section">
        <div className="container-x">
          <Slider
            label="Popular countries"
            viewAll={{ href: "/countries" }}
            header={<SectionHeading eyebrow="Top destinations" title={<>Popular Countries for <em>MBBS Abroad</em></>} />}
          >
            {countries.map((c) => (
              <CountryCard key={c.slug} c={c} count={universitiesInCountry(c.slug).length} />
            ))}
          </Slider>
        </div>
      </section>

      {/* ---------------- NEET TEASER ---------------- */}
      <section className="pb-12 md:pb-20">
        <div className="container-x">
          <div className="relative grid items-center gap-10 overflow-hidden rounded-3xl bg-primary p-8 text-white sm:p-12 lg:grid-cols-2">
            <div className="absolute -top-24 -right-24 size-80 rounded-full bg-accent/50 blur-3xl" aria-hidden />
            <Reveal className="relative">
              <p className="eyebrow">Free tool</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Are you eligible for <span className="text-gold">MBBS abroad?</span></h2>
              <p className="mt-4 text-white/70">
                Enter your NEET status, PCB percentage, category and date of birth. Our checker applies the NMC rules and shows matching universities instantly.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/tools/neet-eligibility" className="btn-gold">Check eligibility <ArrowRight className="size-4" aria-hidden /></Link>
                <Link href="/tools/cost-calculator" className="btn-ghost-light"><Calculator className="size-4" aria-hidden /> Cost calculator</Link>
              </div>
            </Reveal>
            <Reveal as="ul" delay={120} className="relative grid gap-3 sm:grid-cols-2">
              {[
                ["NEET-UG", "Qualified in your category"],
                ["PCB marks", "50% General · 40% reserved"],
                ["Age", "17+ by 31 December"],
                ["Subjects", "Physics, Chemistry, Biology, English"],
              ].map(([t, d]) => (
                <li key={t} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <BadgeCheck className="size-6 text-gold" aria-hidden />
                  <p className="mt-3 font-bold">{t}</p>
                  <p className="text-sm text-white/65">{d}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------- TESTIMONIALS ---------------- */}
      <section className="relative overflow-hidden bg-surface py-16 md:py-24">
        <div className="absolute top-1/2 left-1/2 size-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-3xl" aria-hidden />
        <div className="container-x relative">
          <SectionHeading align="center" title={<>Trusted by <em>students</em> who turned their dream into reality</>} />
          <Reveal className="mt-10">
            <Testimonials />
          </Reveal>
          <Reveal as="dl" className="mx-auto mt-14 grid max-w-2xl grid-cols-2 gap-6 text-center sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-muted">{s.label}</dt>
                <dd className="text-3xl font-bold text-primary"><Counter value={s.value} suffix={s.suffix} /></dd>
              </div>
            ))}
          </Reveal>
          <p className="mt-8 text-center text-sm text-muted">
            Lots of future doctors, <strong className="text-primary">plus you.</strong>
          </p>
        </div>
      </section>

      {/* ---------------- BLOGS ---------------- */}
      <section className="section bg-surface-2/40">
        <div className="container-x">
          <Slider
            label="Latest blogs"
            itemClassName="w-[80%] sm:w-[46%] lg:w-[calc((100%-3*1.25rem)/4)]"
            viewAll={{ href: "/blogs" }}
            header={<SectionHeading eyebrow="Latest insights" title={<>Curated <em>Reading</em></>} text="Guides on MBBS abroad, NMC rules, costs and student life." />}
          >
            {blogs.map((b) => (
              <BlogCard key={b.slug} b={b} />
            ))}
          </Slider>
        </div>
      </section>

      {/* ---------------- FAQ ---------------- */}
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title={<>Questions parents and students <em>ask us</em></>} text="Can't find your answer? Call or WhatsApp us; we're happy to help." />
            <Reveal as="ul" className="mt-6 space-y-2 text-sm text-muted">
              {["Free first counselling session", "Written cost sheet before you commit", "Fees paid directly to the university"].map((t) => (
                <li key={t} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-gold-dark" aria-hidden /> {t}</li>
              ))}
            </Reveal>
          </div>
          <Reveal>
            <FaqList faqs={homeFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand source="Home CTA" />
      <JsonLd data={faqJsonLd(homeFaqs)} />
    </>
  );
}
