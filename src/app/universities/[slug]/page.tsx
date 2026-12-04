import Image from "next/image";
import { blurProps } from "@/data/image-credits";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AlertTriangle, BadgeCheck, CheckCircle2, FileText, Info, MapPin, XCircle } from "lucide-react";
import { getUniversity, similarUniversities, universities } from "@/data/universities";
import { getCountry, countryPath } from "@/data/countries";
import { getCourse } from "@/data/courses";
import { Breadcrumbs, FaqList, PlaceholderArt } from "@/components/ui";
import { UniversityCard } from "@/components/cards";
import StickyTabs from "@/components/StickyTabs";
import Gallery from "@/components/Gallery";
import LeadForm from "@/components/LeadForm";
import JsonLd from "@/components/JsonLd";
import { OpenLeadModalButton } from "@/components/LeadModal";
import { DEFAULT_USD_INR, formatINR, formatUSD } from "@/lib/format";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return universities.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({ params }: PageProps<"/universities/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const u = getUniversity(slug);
  if (!u) return {};
  const country = getCountry(u.country);
  return pageMetadata({
    title: `${u.name} (${u.shortName}): MBBS Fees, Admission 2027`,
    description: `${u.summary} Fees, eligibility, documents, hostel and admission process for Indian students in ${country?.name}.`,
    path: `/universities/${u.slug}`,
    image: u.images[0]?.src,
  });
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "fees", label: "Courses & Fees" },
  { id: "admission", label: "Admission" },
  { id: "campus", label: "Campus & Hostel" },
  { id: "fmge", label: "FMGE / NExT" },
  { id: "faqs", label: "FAQs" },
  { id: "similar", label: "Similar Universities" },
];

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="border-b border-primary/5 py-10 first:pt-0 last:border-0">
      <h2 className="text-2xl font-semibold tracking-tight text-primary">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default async function UniversityPage({ params }: PageProps<"/universities/[slug]">) {
  const { slug } = await params;
  const u = getUniversity(slug);
  if (!u) notFound();
  const country = getCountry(u.country);
  const similar = similarUniversities(u);
  const rate = DEFAULT_USD_INR;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-white">
        <div className="absolute inset-0 opacity-25">
          {u.images[0] ? (
            <Image src={u.images[0].src} alt="" fill priority sizes="100vw" className="object-cover" {...blurProps(u.images[0].src)} />
          ) : (
            <PlaceholderArt colors={country?.gradient ?? ["#001DA5", "#0C1645"]} label="" />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/50" aria-hidden />
        {u.imageIsIllustrative && u.images[0] && (
          <p className="absolute right-3 bottom-2 z-10 text-[10px] text-white/55">Background: {u.images[0].alt.replace(/\s*\(.*\)$/, "")}. Not the campus.</p>
        )}
        <div className="container-x relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.5fr_1fr] lg:items-center">
          <div>
            <Breadcrumbs items={[{ name: "Universities", href: "/universities" }, { name: u.shortName }]} />
            <div className="mt-6 flex flex-wrap gap-2">
              {u.featured && <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-primary">Featured</span>}
              {u.badges.map((b) => (
                <span key={b} className="flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold ring-1 ring-white/20">
                  <BadgeCheck className="size-3.5 text-gold" aria-hidden /> {b}
                </span>
              ))}
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{u.name}</h1>
            <p className="mt-3 flex items-center gap-2 text-white/80">
              <MapPin className="size-4 text-gold" aria-hidden /> {u.city.includes(",") ? u.city : `${u.city}, ${country?.name}`} {country?.flag}
            </p>
            <p className="mt-4 max-w-2xl text-white/80">{u.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <OpenLeadModalButton source={`University: ${u.shortName}`} className="btn-light">Apply / get free counselling</OpenLeadModalButton>
              <Link href={`/tools/cost-calculator?u=${u.slug}`} className="btn-ghost-light">Calculate total cost</Link>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-white/10 ring-1 ring-white/15">
            {u.quickFacts.slice(0, 6).map((f) => (
              <div key={f.label} className="bg-primary/60 p-4 backdrop-blur">
                <dt className="text-[11px] tracking-wide text-white/60 uppercase">{f.label}</dt>
                <dd className="mt-1 text-sm font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {u.placeholder && (
        <div className="border-b border-amber-200 bg-amber-50">
          <p className="container-x flex items-center gap-2 py-3 text-sm text-amber-900">
            <Info className="size-4 shrink-0" aria-hidden />
            This is a placeholder partner listing. Fees, recognition and other details are being confirmed; please contact us for current information.
          </p>
        </div>
      )}

      <StickyTabs tabs={tabs} />

      <div className="container-x grid gap-10 py-12 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <Block id="overview" title={`About ${u.shortName}`}>
            <div className="prose-rmg">
              {u.overview.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {u.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 rounded-2xl bg-surface/70 p-4 text-sm font-medium text-primary">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {h}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-lg font-semibold text-primary">Quick facts</h3>
            <div className="card mt-4 overflow-x-auto">
              <table className="table-rmg">
                <tbody>
                  {u.quickFacts.map((f) => (
                    <tr key={f.label}>
                      <th scope="row" className="w-1/3 !bg-white !font-medium !text-muted">{f.label}</th>
                      <td className="font-semibold !text-primary">{f.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="mt-10 text-lg font-semibold text-primary">Recognition</h3>
            <ul className="mt-3 space-y-2">
              {u.recognition.map((r) => (
                <li key={r} className="flex gap-2.5 text-sm text-muted">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {r}
                </li>
              ))}
            </ul>
          </Block>

          <Block id="fees" title="Courses & fees">
            <p className="mb-4 text-sm text-muted">
              Tuition shown per year. INR at an indicative rate of ₹{rate} per USD. Totals are calculated from the yearly fee. Hostel and mess are extra.
            </p>
            <div className="card overflow-x-auto">
              <table className="table-rmg min-w-[560px]">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Duration</th>
                    <th>Tuition / year</th>
                    <th>Total tuition</th>
                  </tr>
                </thead>
                <tbody>
                  {u.courses.map((c) => {
                    const course = getCourse(c.course);
                    const fee = c.tuitionPerYearUSD;
                    const total = fee === null ? null : fee * c.durationYears;
                    return (
                      <tr key={c.course}>
                        <td className="font-semibold !text-primary">
                          <Link href={`/courses/${c.course}`} className="hover:text-accent">{course?.name ?? c.course}</Link>
                        </td>
                        <td>{c.durationYears} years</td>
                        <td>
                          {fee === null ? (
                            <span className="text-muted">To be confirmed</span>
                          ) : (
                            <>
                              <strong className="text-accent">{formatUSD(fee)}</strong>
                              <span className="block text-xs">≈ {formatINR(fee * rate)}</span>
                            </>
                          )}
                        </td>
                        <td>
                          {total === null ? (
                            "—"
                          ) : (
                            <>
                              <strong className="text-primary">{formatUSD(total)}</strong>
                              <span className="block text-xs">≈ {formatINR(total * rate)}</span>
                            </>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <h3 className="mt-10 text-lg font-semibold text-primary">Other costs to plan for</h3>
            <p className="mt-1 text-sm text-muted">The costs families most often forget. Estimates are indicative.</p>
            <div className="card mt-4 overflow-x-auto">
              <table className="table-rmg min-w-[480px]">
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Approx. amount</th>
                    <th>Frequency</th>
                  </tr>
                </thead>
                <tbody>
                  {u.hiddenCosts.map((h) => (
                    <tr key={h.item}>
                      <td className="font-medium !text-primary">{h.item}</td>
                      <td>{h.amount}</td>
                      <td>{h.frequency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 flex items-start gap-2 text-xs text-muted">
              <AlertTriangle className="size-4 shrink-0 text-gold" aria-hidden />
              Fees are indicative and subject to change by the university. Always pay tuition directly to the university&apos;s official bank account.
            </p>
          </Block>

          <Block id="admission" title="Admission process">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="card p-6">
                <h3 className="font-semibold text-primary">Eligibility</h3>
                <ul className="mt-4 space-y-2.5">
                  {u.eligibility.map((e) => (
                    <li key={e} className="flex gap-2.5 text-sm text-muted">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {e}
                    </li>
                  ))}
                </ul>
                <Link href="/tools/neet-eligibility" className="mt-5 inline-block text-sm font-semibold text-accent hover:underline">
                  Check your eligibility →
                </Link>
              </div>
              <div className="card p-6">
                <h3 className="font-semibold text-primary">Documents checklist</h3>
                <ul className="mt-4 space-y-2.5">
                  {u.documents.map((d) => (
                    <li key={d} className="flex gap-2.5 text-sm text-muted">
                      <FileText className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <h3 className="mt-10 text-lg font-semibold text-primary">Step-by-step</h3>
            <ol className="mt-5 space-y-4 border-l-2 border-surface-2 pl-6">
              {u.admissionSteps.map((s, i) => (
                <li key={s.title} className="relative">
                  <span className="absolute top-0 -left-[37px] grid size-6 place-items-center rounded-full bg-accent text-[11px] font-bold text-white">{i + 1}</span>
                  <p className="font-semibold text-primary">{s.title}</p>
                  <p className="text-sm text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Block id="campus" title="Campus & hostel">
            <div className="grid gap-4 sm:grid-cols-2">
              {u.campus.map((c) => (
                <div key={c.title} className="rounded-2xl bg-surface/70 p-5">
                  <h3 className="font-semibold text-primary">{c.title}</h3>
                  <p className="mt-1.5 text-sm text-muted">{c.text}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-8 font-semibold text-primary">Hostel & food</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {u.hostel.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-muted">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden /> {h}
                </li>
              ))}
            </ul>
            {u.images.length > 1 && (
              <>
                <h3 className="mt-8 mb-4 font-semibold text-primary">Campus photo gallery</h3>
                <Gallery images={u.images} />
              </>
            )}
          </Block>

          <Block id="fmge" title="FMGE / NExT & recognition in India">
            <div className="prose-rmg">
              {u.fmge.map((p) => (
                <p key={p.slice(0, 30)}>{p}</p>
              ))}
            </div>
            {u.myths.length > 0 && (
              <>
                <h3 className="mt-8 text-lg font-semibold text-primary">Myth vs fact</h3>
                <div className="mt-4 grid gap-4">
                  {u.myths.map((m) => (
                    <div key={m.myth} className="grid overflow-hidden rounded-2xl border border-primary/5 sm:grid-cols-2">
                      <p className="flex gap-2.5 bg-primary/[0.03] p-4 text-sm text-muted">
                        <XCircle className="mt-0.5 size-4 shrink-0 text-primary/40" aria-hidden />
                        <span><strong className="block text-xs tracking-wide text-primary/50 uppercase">Myth</strong>{m.myth}</span>
                      </p>
                      <p className="flex gap-2.5 bg-surface/70 p-4 text-sm text-primary">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                        <span><strong className="block text-xs tracking-wide text-accent uppercase">Fact</strong>{m.fact}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </Block>

          <Block id="faqs" title="Frequently asked questions">
            <FaqList faqs={u.faqs} />
          </Block>

          <Block id="similar" title="Similar universities">
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {similar.map((s) => (
                <UniversityCard key={s.slug} u={s} />
              ))}
            </div>
            {country && (
              <Link href={countryPath(country.slug)} className="btn-outline mt-8">
                Read the MBBS in {country.name} guide
              </Link>
            )}
          </Block>
        </div>

        <aside className="lg:sticky lg:top-40 lg:self-start" id="check-eligibility">
          <div className="card overflow-hidden">
            <div className="bg-gradient-to-br from-accent to-accent p-5 text-white">
              <p className="text-lg font-semibold">Check your eligibility</p>
              <p className="text-sm text-white/80">for {u.shortName}: free, with a call back from a counsellor.</p>
            </div>
            <div className="p-5">
              <LeadForm source={`Eligibility: ${u.shortName}`} variant="compact" submitLabel="Check eligibility" defaultCountry={country?.name} />
            </div>
          </div>
        </aside>
      </div>

      <JsonLd data={faqJsonLd(u.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Universities", path: "/universities" },
          { name: u.name, path: `/universities/${u.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollegeOrUniversity",
          name: u.name,
          alternateName: u.shortName,
          address: { "@type": "PostalAddress", addressLocality: u.city, addressCountry: country?.name },
          ...(u.images[0] ? { image: u.images[0].src } : {}),
        }}
      />
    </>
  );
}
