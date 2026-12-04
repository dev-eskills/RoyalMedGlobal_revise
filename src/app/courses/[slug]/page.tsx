import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Briefcase, CheckCircle2, Clock, GraduationCap } from "lucide-react";
import { courses, getCourse } from "@/data/courses";
import { universities } from "@/data/universities";
import { PageHero } from "@/components/ui";
import { UniversityCard } from "@/components/cards";
import LeadForm from "@/components/LeadForm";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const c = getCourse((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: `${c.name} Abroad for Indian Students`, description: c.summary, path: `/courses/${c.slug}` });
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const c = getCourse((await params).slug);
  if (!c) notFound();
  const unis = universities.filter((u) => u.courses.some((x) => x.course === c.slug));

  return (
    <>
      <PageHero crumbs={[{ name: "Courses", href: "/courses" }, { name: c.shortName }]} eyebrow={c.degree} title={c.name} text={c.summary} image="/images/classroom.jpg">
        <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm"><Clock className="size-4 text-gold" aria-hidden /> {c.duration}</p>
      </PageHero>
      <div className="container-x grid gap-10 py-12 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-primary">Overview</h2>
            <div className="prose-rmg mt-3">{c.overview.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {c.highlights.map((h) => <li key={h} className="rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold text-primary">{h}</li>)}
            </ul>
          </section>
          <section className="grid gap-5 md:grid-cols-2">
            <div className="card p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-primary"><GraduationCap className="size-5 text-gold-dark" aria-hidden /> Eligibility</h2>
              <ul className="mt-4 space-y-2.5">{c.eligibility.map((e) => <li key={e} className="flex gap-2.5 text-sm text-muted"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden /> {e}</li>)}</ul>
            </div>
            <div className="card p-6">
              <h2 className="flex items-center gap-2 text-lg font-bold text-primary"><Briefcase className="size-5 text-gold-dark" aria-hidden /> Career options</h2>
              <ul className="mt-4 space-y-2.5">{c.careers.map((e) => <li key={e} className="flex gap-2.5 text-sm text-muted"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden /> {e}</li>)}</ul>
            </div>
          </section>
          <section>
            <h2 className="text-2xl font-bold text-primary">Universities offering {c.shortName}</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{unis.map((u) => <UniversityCard key={u.slug} u={u} />)}</div>
          </section>
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="card overflow-hidden">
            <div className="bg-primary p-5 text-white"><p className="text-lg font-bold">Interested in {c.shortName}?</p><p className="text-sm text-white/70">Talk to a counsellor for free.</p></div>
            <div className="p-5"><LeadForm source={`Course: ${c.shortName}`} variant="compact" defaultCourse={c.slug} /></div>
          </div>
        </aside>
      </div>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Courses", path: "/courses" }, { name: c.name, path: `/courses/${c.slug}` }])} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Course", name: c.name, description: c.summary, provider: { "@type": "Organization", name: "Royal Med Global" } }} />
    </>
  );
}
