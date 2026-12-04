import { Suspense } from "react";
import { PageHero } from "@/components/ui";
import CostCalculator from "@/components/CostCalculator";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "MBBS Abroad Cost Calculator (USD & INR)",
  description: "Estimate the full cost of MBBS abroad: tuition, hostel, mess, visa, insurance and flights, in USD and INR with an editable exchange rate.",
  path: "/tools/cost-calculator",
});

export default function CostCalculatorPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Tools" }, { name: "Cost Calculator" }]} eyebrow="Free tool" title="MBBS abroad cost calculator" text="See the full course cost, not just tuition, in dollars and rupees." image="/images/photos/calculator.webp" />
      <section className="section bg-surface">
        <div className="container-x">
          <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-white" />}>
            <CostCalculator />
          </Suspense>
        </div>
      </section>
    </>
  );
}
