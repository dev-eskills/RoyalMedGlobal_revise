import { CheckCircle2, XCircle } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/ui";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";

export const metadata = pageMetadata({
  title: "MBBS in India vs MBBS Abroad: Cost & Pathway Comparison",
  description: "Compare MBBS at Indian private colleges with MBBS abroad: total cost, admission, recognition, licensing exam and career pathway.",
  path: "/mbbs-india-vs-abroad",
});

// TODO(client): review these indicative ranges each year.
const rows = [
  ["Admission basis", "NEET rank (very competitive for government seats)", "NEET qualification + university admission"],
  ["Government college fees (total)", "Low, but seats are very limited", "Not applicable"],
  ["Private / deemed college (total)", "≈ ₹60 lakh – ₹1.2 crore+", "≈ ₹20 – 50 lakh incl. living (country-dependent)"],
  ["Donation / management quota", "Common in some private colleges", "No donation at reputable universities"],
  ["Course duration", "5.5 years (incl. internship)", "≈ 6 years incl. internship abroad, then internship in India"],
  ["Medium", "English", "English (NMC requirement)"],
  ["Licensing to practise in India", "NExT (once implemented)", "FMGE today / NExT once implemented"],
  ["Clinical exposure", "Indian disease profile", "Varies; check hospital tie-ups and patient load"],
  ["Global exposure", "Limited", "International classmates and culture"],
];

export default function IndiaVsAbroadPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "MBBS India vs Abroad" }]} eyebrow="Decide wisely" title="MBBS in India vs MBBS abroad" text="An honest comparison of cost, admission and the road to practising in India." image="/images/photos/india-gate.webp" />
      <section className="section bg-surface">
        <div className="container-x">
          <Reveal className="card overflow-x-auto">
            <table className="table-rmg min-w-[680px]">
              <thead><tr><th>Factor</th><th>MBBS in India</th><th>MBBS abroad</th></tr></thead>
              <tbody>
                {rows.map(([f, a, b]) => (
                  <tr key={f}><th scope="row" className="!bg-white">{f}</th><td>{a}</td><td className="!text-primary">{b}</td></tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="mt-3 text-xs text-muted">Indicative figures for comparison only; fees vary widely by college, state and year.</p>
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Who should choose what" title={<>The right choice <em>depends on you</em></>} />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal className="card p-6">
              <h2 className="text-xl font-bold text-primary">Stay in India if…</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {["You have a rank likely to get a government seat", "Your budget comfortably covers a private college", "You prefer to stay close to family throughout"].map((t) => (
                  <li key={t} className="flex gap-2.5"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden /> {t}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={100} className="card p-6">
              <h2 className="text-xl font-bold text-primary">Consider abroad if…</h2>
              <ul className="mt-4 space-y-2.5 text-sm text-muted">
                {["You qualified NEET but missed an affordable seat", "You want an NMC-compliant degree within a fixed budget", "You're ready to prepare seriously for FMGE/NExT"].map((t) => (
                  <li key={t} className="flex gap-2.5"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden /> {t}</li>
                ))}
              </ul>
              <p className="mt-4 flex gap-2.5 text-sm text-muted"><XCircle className="mt-0.5 size-4 shrink-0 text-rose-500" aria-hidden /> Avoid any university that cannot prove NMC compliance.</p>
            </Reveal>
          </div>
        </div>
      </section>
      <CtaBand source="India vs Abroad" />
    </>
  );
}
