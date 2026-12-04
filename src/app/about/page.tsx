import Image from "next/image";
import { Compass, Eye, HeartHandshake, Scale, ShieldCheck, Target } from "lucide-react";
import AvatarIllustration from "@/components/AvatarIllustration";
import { stats } from "@/data/site";
import { PageHero, SectionHeading } from "@/components/ui";
import Counter from "@/components/Counter";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";

export const metadata = pageMetadata({
  title: "About Royal Med Global",
  description: "Royal Med Global is an Indore-based MBBS abroad consultancy helping Indian students choose NMC-compliant universities with honest, transparent guidance.",
  path: "/about",
});

const values = [
  { Icon: ShieldCheck, t: "Integrity", d: "We recommend only universities we would send our own children to." },
  { Icon: Scale, t: "Transparency", d: "Every cost in writing. No hidden charges, no surprises." },
  { Icon: HeartHandshake, t: "Care", d: "Students and parents are supported long after admission." },
  { Icon: Compass, t: "Clarity", d: "Plain-language guidance on rules, risks and options." },
];

// TODO(client): replace team placeholders with real names, roles and photos.
const team = [
  { name: "Founder & Director", role: "Name to be added" },
  { name: "Senior Admissions Counsellor", role: "Name to be added" },
  { name: "Documentation & Visa Lead", role: "Name to be added" },
  { name: "Student Support (Uzbekistan)", role: "Name to be added" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "About Us" }]} eyebrow="About us" title="Honest guidance for India's future doctors" text="An Indore team helping families choose the right medical university abroad, with care, clarity and accountability." image="/images/campus-gate.jpg" />
      <section className="section">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Our story" title={<>Built around <em>one question</em>: would we send our own child here?</>} />
            <div className="prose-rmg mt-5">
              <p>Royal Med Global started in Indore after seeing too many families make six-year decisions based on glossy brochures and unclear promises. We set out to do it differently: verify every university, write every cost down, and stay with students long after admission.</p>
              <p>Today we guide NEET-qualified students to English-medium, NMC-compliant medical universities, beginning with our flagship partner Bukhara Innovative Education and Medical University in Uzbekistan.</p>
            </div>
          </Reveal>
          <Reveal variant="zoom" className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lift">
            <Image src="/images/hero-campus.jpg" alt="BITU campus in Bukhara" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>
      <section className="bg-gradient-to-br from-primary to-accent py-14 text-white">
        {/* TODO(client): placeholder stats, edit in src/data/site.ts */}
        <dl className="container-x grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse"><dt className="mt-1 text-sm text-white/70">{s.label}</dt><dd className="text-4xl font-bold text-gold"><Counter value={s.value} suffix={s.suffix} /></dd></div>
          ))}
        </dl>
      </section>
      <section className="section bg-surface">
        <div className="container-x grid gap-5 md:grid-cols-2">
          <Reveal className="card p-8"><Target className="size-8 text-gold-dark" aria-hidden /><h2 className="mt-4 text-xl font-bold text-primary">Our mission</h2><p className="mt-2 text-muted">To help every deserving NEET-qualified student become a doctor through safe, recognised and affordable medical education, with honest advice at every step.</p></Reveal>
          <Reveal delay={100} className="card p-8"><Eye className="size-8 text-gold-dark" aria-hidden /><h2 className="mt-4 text-xl font-bold text-primary">Our vision</h2><p className="mt-2 text-muted">To be the most trusted name for MBBS abroad in central India, known for transparency and for the doctors our students become.</p></Reveal>
        </div>
        <div className="container-x mt-12">
          <SectionHeading align="center" eyebrow="Our values" title={<>What we <em>stand for</em></>} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ Icon, t, d }, i) => (
              <Reveal delay={i * 70} key={t} className="card card-hover p-6"><Icon className="size-7 text-accent" aria-hidden /><h3 className="mt-3 font-bold text-primary">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Our team" title={<>The people <em>behind</em> your journey</>} />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 70} className="card p-6 text-center">
                <AvatarIllustration variant={i + 1} className="mx-auto size-20" />
                <p className="mt-4 font-bold text-primary">{m.name}</p>
                <p className="text-xs text-muted">{m.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand source="About page" />
    </>
  );
}
