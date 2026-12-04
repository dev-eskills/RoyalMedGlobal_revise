"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Info } from "lucide-react";
import { universities, getUniversity } from "@/data/universities";
import { costBreakdown, defaultCostInputs, type CostInputs } from "@/lib/cost";
import { DEFAULT_USD_INR, formatINR, formatLakh, formatUSD } from "@/lib/format";
import { OpenLeadModalButton } from "./LeadModal";

const fields: { key: keyof CostInputs; label: string; step?: number }[] = [
  { key: "years", label: "Course duration (years)", step: 0.5 },
  { key: "tuitionPerYear", label: "Tuition per year (USD)" },
  { key: "hostelPerYear", label: "Hostel per year (USD)" },
  { key: "messPerYear", label: "Mess / food per year (USD)" },
  { key: "visaInsurancePerYear", label: "Visa, insurance & registration per year (USD)" },
  { key: "flightPerTrip", label: "Flight per one-way trip (USD)" },
  { key: "tripsPerYear", label: "One-way trips per year" },
];

export default function CostCalculator() {
  const params = useSearchParams();
  const initial = getUniversity(params.get("u") ?? "") ?? universities.find((u) => u.featured) ?? universities[0];
  const [slug, setSlug] = useState(initial.slug);
  const [inputs, setInputs] = useState<CostInputs>(() => defaultCostInputs(initial));
  const [rate, setRate] = useState(DEFAULT_USD_INR);

  const u = getUniversity(slug)!;
  const result = useMemo(() => costBreakdown(inputs), [inputs]);

  function pick(s: string) {
    setSlug(s);
    setInputs(defaultCostInputs(getUniversity(s)!));
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[400px_1fr]">
      <div className="card space-y-4 p-6">
        <div>
          <label htmlFor="cc-u" className="label">University</label>
          <select id="cc-u" value={slug} onChange={(e) => pick(e.target.value)} className="input">
            {universities.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
          </select>
        </div>
        {u.placeholder && (
          <p className="flex gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-800"><Info className="size-4 shrink-0" aria-hidden /> Fees for this university are still being confirmed. Enter figures to estimate, or ask us for current fees.</p>
        )}
        <div className="grid grid-cols-2 gap-3">
          {fields.map((f) => (
            <div key={f.key} className={f.key === "years" || f.key === "tripsPerYear" ? "" : "col-span-2 sm:col-span-1 lg:col-span-2"}>
              <label htmlFor={`cc-${f.key}`} className="label">{f.label}</label>
              <input
                id={`cc-${f.key}`}
                type="number"
                min={0}
                step={f.step ?? 1}
                value={inputs[f.key]}
                onChange={(e) => setInputs((i) => ({ ...i, [f.key]: Math.max(0, Number(e.target.value)) }))}
                className="input"
              />
            </div>
          ))}
          <div className="col-span-2">
            <label htmlFor="cc-rate" className="label">Exchange rate (₹ per USD)</label>
            <input id="cc-rate" type="number" min={1} step={0.1} value={rate} onChange={(e) => setRate(Math.max(1, Number(e.target.value)))} className="input" />
          </div>
        </div>
        <p className="text-xs text-muted">Defaults come from our data; hostel, mess, visa and flight figures are estimates. Fees are indicative and subject to change.</p>
      </div>

      <div className="space-y-5">
        <div className="rounded-2xl bg-gradient-to-br from-primary to-accent p-6 text-white sm:p-8">
          <p className="text-sm text-white/70">Estimated total for {inputs.years} years at {u.shortName}</p>
          <p className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">{formatUSD(result.total)}</p>
          <p className="mt-1 text-xl font-semibold text-gold">≈ {formatINR(result.total * rate)} <span className="text-sm text-white/70">({formatLakh(result.total * rate)})</span></p>
          <p className="mt-3 text-sm text-white/70">Per year ≈ {formatUSD(result.perYear)} · {formatINR(result.perYear * rate)}</p>
        </div>
        <div className="card overflow-x-auto">
          <table className="table-rmg min-w-[520px]">
            <thead><tr><th>Item</th><th>Per year</th><th>Full course (USD)</th><th>Full course (INR)</th></tr></thead>
            <tbody>
              {result.rows.map((r) => (
                <tr key={r.label}>
                  <td className="font-medium !text-primary">{r.label}</td>
                  <td>{formatUSD(r.perYear)}</td>
                  <td>{formatUSD(r.total)}</td>
                  <td>{formatINR(r.total * rate)}</td>
                </tr>
              ))}
              <tr>
                <td className="font-bold !text-primary">Total</td>
                <td className="font-bold !text-primary">{formatUSD(result.perYear)}</td>
                <td className="font-bold !text-primary">{formatUSD(result.total)}</td>
                <td className="font-bold !text-primary">{formatINR(result.total * rate)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap gap-3">
          <OpenLeadModalButton source={`Cost calculator: ${u.shortName}`} className="btn-gold">Get an exact cost sheet</OpenLeadModalButton>
          <button type="button" onClick={() => window.print()} className="btn-outline">Print / save as PDF</button>
        </div>
      </div>
    </div>
  );
}
