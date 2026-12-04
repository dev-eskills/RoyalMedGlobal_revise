import { countries } from "@/data/countries";
import { universitiesInCountry } from "@/data/universities";
import { PageHero } from "@/components/ui";
import { CountryCard } from "@/components/cards";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";

export const metadata = pageMetadata({
  title: "Study MBBS Abroad: Compare Countries",
  description: "Compare MBBS abroad destinations for Indian students: Uzbekistan, Russia, Georgia, Kazakhstan, Kyrgyzstan, Nepal and Bangladesh. Fees, climate, food and recognition.",
  path: "/countries",
});

export default function CountriesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Countries" }]} eyebrow="Destinations" title="Where should you study MBBS?" text="Compare budgets, climate, food, safety and NMC compliance across our destinations." image="/images/bukhara-city.jpg" />
      <section className="section bg-surface">
        <div className="container-x">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {countries.map((c, i) => (
              <Reveal delay={(i % 4) * 70} key={c.slug}>
                <CountryCard c={c} count={universitiesInCountry(c.slug).length} />
              </Reveal>
            ))}
          </div>
          <Reveal className="card mt-12 overflow-x-auto">
            <table className="table-rmg min-w-[760px]">
              <caption className="sr-only">Country comparison</caption>
              <thead>
                <tr><th>Country</th><th>Tuition / year</th><th>Living / month</th><th>Total course (indicative)</th><th>Duration</th></tr>
              </thead>
              <tbody>
                {countries.map((c) => (
                  <tr key={c.slug}>
                    <td className="font-semibold !text-primary">{c.flag} {c.name}</td>
                    <td>{c.budget.tuitionPerYear}</td>
                    <td>{c.budget.livingPerMonth}</td>
                    <td>{c.budget.totalCourse}</td>
                    <td>{c.quickFacts[0]?.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="mt-3 text-xs text-muted">All figures are indicative and subject to change. Confirm current fees with our counsellors.</p>
        </div>
      </section>
      <CtaBand source="Countries page" />
    </>
  );
}
