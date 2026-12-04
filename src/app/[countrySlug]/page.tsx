import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, CloudSun, ShieldCheck, ThumbsDown, ThumbsUp, Utensils, Wallet } from "lucide-react";
import { countries, getCountry } from "@/data/countries";
import { universitiesInCountry } from "@/data/universities";
import { FaqList, PageHero } from "@/components/ui";
import { UniversityCard } from "@/components/cards";
import LeadForm from "@/components/LeadForm";
import JsonLd from "@/components/JsonLd";
import StickyTabs from "@/components/StickyTabs";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

/** Country guides live at /mbbs-in-<country>. Any other root slug 404s. */
export const dynamicParams = false;
const PREFIX = "mbbs-in-";

export function generateStaticParams() {
  return countries.map((c) => ({ countrySlug: `${PREFIX}${c.slug}` }));
}

function resolve(slug: string) {
  return slug.startsWith(PREFIX) ? getCountry(slug.slice(PREFIX.length)) : undefined;
}

export async function generateMetadata({ params }: PageProps<"/[countrySlug]">): Promise<Metadata> {
  const c = resolve((await params).countrySlug);
  if (!c) return {};
  return pageMetadata({
    title: `MBBS in ${c.name} for Indian Students: Fees, Universities, Admission 2027`,
    description: `${c.tagline}. Fees, top universities, visa process, food, climate, safety, pros and cons of studying MBBS in ${c.name}.`,
    path: `/${PREFIX}${c.slug}`,
    image: c.image,
  });
}

const tabs = [
  { id: "why", label: "Why " },
  { id: "budget", label: "Budget" },
  { id: "universities", label: "Universities" },
  { id: "visa", label: "Visa steps" },
  { id: "life", label: "Student life" },
  { id: "pros-cons", label: "Pros & cons" },
  { id: "faqs", label: "FAQs" },
];

export default async function CountryPage({ params }: PageProps<"/[countrySlug]">) {
  const c = resolve((await params).countrySlug);
  if (!c) notFound();
  const unis = universitiesInCountry(c.slug);
  const path = `/${PREFIX}${c.slug}`;

  return (
    <>
      <PageHero
        crumbs={[{ name: "Countries", href: "/countries" }, { name: `MBBS in ${c.name}` }]}
        eyebrow={`${c.flag} Country guide`}
        title={`MBBS in ${c.name}`}
        text={c.tagline}
        image={c.image ?? "/images/classroom.jpg"}
      >
        <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3">
          {c.quickFacts.map((f) => (
            <div key={f.label} className="rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur">
              <dt className="text-[11px] tracking-wide text-white/60 uppercase">{f.label}</dt>
              <dd className="mt-0.5 text-sm font-semibold">{f.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <StickyTabs tabs={tabs.map((t) => (t.id === "why" ? { ...t, label: `Why ${c.name}` } : t))} />

      <div className="container-x grid gap-10 py-12 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0 space-y-14">
          <section id="why">
            <h2 className="text-2xl font-bold text-primary">Why study MBBS in {c.name}?</h2>
            <p className="prose-rmg mt-3">{c.intro}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.whyStudy.map((w) => (
                <div key={w.title} className="card p-5">
                  <CheckCircle2 className="size-5 text-gold-dark" aria-hidden />
                  <h3 className="mt-2 font-bold text-primary">{w.title}</h3>
                  <p className="mt-1 text-sm text-muted">{w.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="budget">
            <h2 className="text-2xl font-bold text-primary">Budget (indicative)</h2>
            <div className="card mt-5 overflow-x-auto">
              <table className="table-rmg">
                <tbody>
                  {[
                    ["Tuition per year", c.budget.tuitionPerYear],
                    ["Hostel per year", c.budget.hostelPerYear],
                    ["Living cost per month", c.budget.livingPerMonth],
                    ["Total course cost", c.budget.totalCourse],
                  ].map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row" className="w-1/2 !bg-white !font-medium !text-muted"><Wallet className="mr-2 inline size-4 text-gold-dark" aria-hidden />{k}</th>
                      <td className="font-semibold !text-primary">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-muted">Ranges are indicative and vary by university and exchange rate. Use the cost calculator for a university-wise estimate.</p>
          </section>

          <section id="universities">
            <h2 className="text-2xl font-bold text-primary">Universities in {c.name}</h2>
            {unis.length ? (
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {unis.map((u) => (
                  <UniversityCard key={u.slug} u={u} />
                ))}
              </div>
            ) : (
              <p className="mt-3 text-muted">Partner universities are being added. Contact us for current options.</p>
            )}
          </section>

          <section id="visa">
            <h2 className="text-2xl font-bold text-primary">Visa & travel steps</h2>
            <ol className="mt-5 space-y-3">
              {c.visaSteps.map((s, i) => (
                <li key={s} className="flex gap-4 rounded-xl bg-surface p-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gold text-sm font-bold text-primary">{i + 1}</span>
                  <span className="text-sm text-primary">{s}</span>
                </li>
              ))}
            </ol>
          </section>

          <section id="life">
            <h2 className="text-2xl font-bold text-primary">Food, climate & safety</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {[
                { Icon: Utensils, t: "Food", d: c.life.food },
                { Icon: CloudSun, t: "Climate", d: c.life.climate },
                { Icon: ShieldCheck, t: "Safety", d: c.life.safety },
              ].map(({ Icon, t, d }) => (
                <div key={t} className="card p-5">
                  <Icon className="size-6 text-accent" aria-hidden />
                  <h3 className="mt-2 font-bold text-primary">{t}</h3>
                  <p className="mt-1 text-sm text-muted">{d}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="pros-cons">
            <h2 className="text-2xl font-bold text-primary">Pros & cons</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-5">
                <h3 className="flex items-center gap-2 font-bold text-emerald-800"><ThumbsUp className="size-5" aria-hidden /> Pros</h3>
                <ul className="mt-3 space-y-2 text-sm text-emerald-900">{c.pros.map((p) => <li key={p}>• {p}</li>)}</ul>
              </div>
              <div className="rounded-2xl border border-rose-100 bg-rose-50/60 p-5">
                <h3 className="flex items-center gap-2 font-bold text-rose-800"><ThumbsDown className="size-5" aria-hidden /> Things to consider</h3>
                <ul className="mt-3 space-y-2 text-sm text-rose-900">{c.cons.map((p) => <li key={p}>• {p}</li>)}</ul>
              </div>
            </div>
          </section>

          <section id="faqs">
            <h2 className="mb-5 text-2xl font-bold text-primary">FAQs: MBBS in {c.name}</h2>
            <FaqList faqs={c.faqs} />
          </section>
        </div>

        <aside className="lg:sticky lg:top-40 lg:self-start">
          <div className="card overflow-hidden">
            <div className="bg-primary p-5 text-white">
              <p className="text-lg font-bold">Planning MBBS in {c.name}?</p>
              <p className="text-sm text-white/70">Get a free shortlist and cost sheet.</p>
            </div>
            <div className="p-5">
              <LeadForm source={`Country: ${c.name}`} variant="compact" defaultCountry={c.name} submitLabel="Get free guidance" />
            </div>
          </div>
        </aside>
      </div>

      <JsonLd data={faqJsonLd(c.faqs)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Countries", path: "/countries" }, { name: `MBBS in ${c.name}`, path }])} />
    </>
  );
}
