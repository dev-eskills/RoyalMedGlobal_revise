import { Suspense } from "react";
import { PageHero } from "@/components/ui";
import UniversityExplorer from "@/components/UniversityExplorer";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "MBBS Abroad Universities: Search & Compare",
  description:
    "Search NMC-compliant medical universities abroad by country, course and budget. Compare fees, recognition and facilities for MBBS in Uzbekistan, Russia, Georgia and more.",
  path: "/universities",
});

export default function UniversitiesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Universities" }]}
        eyebrow="Partner universities"
        title="Find the right medical university for you"
        text="Filter by country, course and annual budget. Every listing shows indicative tuition; fees marked “to be confirmed” are being verified for the current intake."
        image="/images/campus-gate.jpg"
      />
      <section className="section pt-10 sm:pt-12">
        <div className="container-x">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-surface" />}>
            <UniversityExplorer />
          </Suspense>
        </div>
      </section>
      <CtaBand source="Universities page" />
    </>
  );
}
