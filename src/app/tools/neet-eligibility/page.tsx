import { PageHero } from "@/components/ui";
import NeetChecker from "@/components/NeetChecker";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "NEET Eligibility Checker for MBBS Abroad (NMC Rules)",
  description: "Check if you are eligible for MBBS abroad under NMC rules: NEET qualification, PCB percentage by category, age and subjects. Free and instant.",
  path: "/tools/neet-eligibility",
});

// TODO(client): bump this each admission cycle.
const ADMISSION_YEAR = 2027;

export default function NeetEligibilityPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Tools" }, { name: "NEET Eligibility" }]} eyebrow="Free tool" title="NEET eligibility checker" text="Find out in seconds whether you meet the NMC requirements for studying MBBS abroad." image="/images/photos/checklist.webp" />
      <section className="section bg-surface">
        <div className="container-x"><NeetChecker defaultYear={ADMISSION_YEAR} /></div>
      </section>
    </>
  );
}
