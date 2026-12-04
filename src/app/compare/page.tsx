import { PageHero } from "@/components/ui";
import CompareTool from "@/components/CompareTool";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Compare MBBS Abroad Universities",
  description: "Compare up to three medical universities abroad side by side: fees, duration, recognition, hostel, medium and more.",
  path: "/compare",
});

export default function ComparePage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Compare" }]} eyebrow="Free tool" title="Compare universities side by side" text="Pick two or three universities to compare fees, recognition, facilities and more." image="/images/photos/campus-walk.webp" />
      <section className="section bg-surface"><div className="container-x"><CompareTool /></div></section>
      <CtaBand source="Compare page" />
    </>
  );
}
