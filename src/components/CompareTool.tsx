"use client";

import Link from "next/link";
import { useState } from "react";
import { getUniversity, mbbsCourse, universities, type University } from "@/data/universities";
import { getCountry } from "@/data/countries";
import { DEFAULT_USD_INR, formatINR, formatUSD } from "@/lib/format";

const fact = (u: University, label: string) => u.quickFacts.find((f) => f.label.toLowerCase().includes(label))?.value ?? "To be confirmed";
const money = (n: number | null) => (n === null ? "To be confirmed" : formatUSD(n));

const rows: { label: string; value: (u: University) => React.ReactNode }[] = [
  { label: "Country", value: (u) => `${getCountry(u.country)?.flag ?? ""} ${getCountry(u.country)?.name ?? ""}` },
  { label: "City", value: (u) => u.city },
  { label: "Type", value: (u) => u.type },
  { label: "Recognition", value: (u) => u.recognition.join("; ") },
  { label: "MBBS duration", value: (u) => `${mbbsCourse(u).durationYears} years` },
  { label: "Tuition / year", value: (u) => money(mbbsCourse(u).tuitionPerYearUSD) },
  {
    label: "Total tuition",
    value: (u) => {
      const c = mbbsCourse(u);
      if (c.tuitionPerYearUSD === null) return "To be confirmed";
      const t = c.tuitionPerYearUSD * c.durationYears;
      return `${formatUSD(t)} (≈ ${formatINR(t * DEFAULT_USD_INR)})`;
    },
  },
  { label: "Hostel / year", value: (u) => money(u.living.hostelPerYearUSD) },
  { label: "Mess / year", value: (u) => money(u.living.messPerYearUSD) },
  { label: "Medium", value: (u) => fact(u, "medium") },
  { label: "IELTS / TOEFL", value: (u) => fact(u, "ielts") },
  { label: "Hospitals", value: (u) => fact(u, "hospital") },
  { label: "Courses", value: (u) => u.courses.map((c) => c.course.toUpperCase()).join(", ") },
];

export default function CompareTool() {
  const [picked, setPicked] = useState<string[]>([universities[0].slug, universities[1].slug, ""]);
  const list = picked.map((s) => getUniversity(s)).filter((u): u is University => !!u);

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        {picked.map((s, i) => (
          <div key={i}>
            <label htmlFor={`cmp-${i}`} className="label">University {i + 1}{i === 2 ? " (optional)" : ""}</label>
            <select id={`cmp-${i}`} value={s} onChange={(e) => setPicked((p) => p.map((x, j) => (j === i ? e.target.value : x)))} className="input">
              <option value="">Select…</option>
              {universities.map((u) => (
                <option key={u.slug} value={u.slug} disabled={picked.includes(u.slug) && u.slug !== s}>{u.name}</option>
              ))}
            </select>
          </div>
        ))}
      </div>
      {list.length < 2 ? (
        <p className="card mt-8 p-8 text-center text-muted">Select at least two universities to compare.</p>
      ) : (
        <div className="card mt-8 overflow-x-auto">
          <table className="table-rmg min-w-[640px]">
            <caption className="sr-only">University comparison</caption>
            <thead>
              <tr>
                <th className="w-44">Feature</th>
                {list.map((u) => (
                  <th key={u.slug}>
                    <Link href={`/universities/${u.slug}`} className="hover:text-accent">{u.name}</Link>
                    {u.placeholder && <span className="mt-1 block text-[11px] font-medium text-amber-700">Details to be confirmed</span>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="!bg-white !font-medium !text-muted">{r.label}</th>
                  {list.map((u) => <td key={u.slug} className="!text-primary">{r.value(u)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <p className="mt-3 text-xs text-muted">Fees are indicative and subject to change. INR at ₹{DEFAULT_USD_INR}/USD.</p>
    </div>
  );
}
