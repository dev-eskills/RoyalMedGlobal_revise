import { universities } from "@/data/universities";
import { PageHero } from "@/components/ui";
import Gallery from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Gallery: Campus Life at BITU, Bukhara",
  description: "Photos of the campus, hospital, labs, library, hostel facilities and city life at Bukhara Innovative Education and Medical University.",
  path: "/gallery",
});

export default function GalleryPage() {
  const images = universities.find((u) => u.featured)?.images ?? [];
  return (
    <>
      <PageHero crumbs={[{ name: "Gallery" }]} eyebrow="Gallery" title="Inside campus life" text="Teaching hospital, labs, library, sports and the historic city of Bukhara." image="/images/stadium.jpg" />
      <section className="section bg-surface">
        <div className="container-x"><Gallery images={images} /></div>
      </section>
      <CtaBand source="Gallery page" />
    </>
  );
}
