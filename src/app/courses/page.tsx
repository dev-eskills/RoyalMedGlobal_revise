import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { courses } from "@/data/courses";
import { universities } from "@/data/universities";
import { PageHero } from "@/components/ui";
import CourseIcon from "@/components/CourseIcon";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";

export const metadata = pageMetadata({
  title: "Courses Abroad: MBBS, BDS, Pharmacy, Nursing & More",
  description: "Explore English-medium MBBS, dentistry, pharmacy, nursing, pediatrics and psychology programmes at partner universities abroad.",
  path: "/courses",
});

export default function CoursesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Courses" }]} eyebrow="Courses" title="Choose your course" text="Medical and health-science programmes taught in English at partner universities." image="/images/photos/lab-coats.webp" />
      <section className="section bg-surface">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c, i) => {
            const count = universities.filter((u) => u.courses.some((x) => x.course === c.slug)).length;
            return (
              <Reveal key={c.slug} delay={(i % 3) * 80} className="h-full"><Link href={`/courses/${c.slug}`} className="group card card-hover flex h-full flex-col p-6">
                <span className="grid size-14 place-items-center rounded-2xl bg-surface-2 text-primary transition group-hover:bg-primary group-hover:text-gold">
                  <CourseIcon name={c.icon} className="size-7" />
                </span>
                <h2 className="mt-5 text-xl font-bold text-primary">{c.name}</h2>
                <p className="mt-2 flex-1 text-sm text-muted">{c.summary}</p>
                <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-xs">
                  <span className="flex items-center gap-1.5 text-muted"><Clock className="size-3.5" aria-hidden /> {c.duration}</span>
                  <span className="flex items-center gap-1 font-semibold text-gold-dark">{count} {count === 1 ? "university" : "universities"} <ArrowRight className="size-3.5 transition group-hover:translate-x-1" aria-hidden /></span>
                </div>
              </Link></Reveal>
            );
          })}
        </div>
      </section>
      <CtaBand source="Courses page" />
    </>
  );
}
