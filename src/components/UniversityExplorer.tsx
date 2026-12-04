"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { universities, startingFee } from "@/data/universities";
import { UniversityCard } from "./cards";
import Dropdown from "./Dropdown";
import { countryOptions, courseOptions } from "./selectOptions";

const countryOpts = countryOptions();
const courseOpts = courseOptions({ firstLabel: "All courses" });

export const feeRanges = [
  { value: "", label: "Any budget" },
  { value: "0-3000", label: "Up to USD 3,000 / yr" },
  { value: "3000-5000", label: "USD 3,000 – 5,000 / yr" },
  { value: "5000-100000", label: "Above USD 5,000 / yr" },
  { value: "tbc", label: "Fees to be confirmed" },
];

export default function UniversityExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [q, setQ] = useState(params.get("q") ?? "");
  const country = params.get("country") ?? "";
  const course = params.get("course") ?? "";
  const fee = params.get("fee") ?? "";
  const nmc = params.get("nmc") === "1";

  function setParam(key: string, value: string) {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    router.replace(`${pathname}${next.size ? `?${next}` : ""}`, { scroll: false });
  }

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return universities
      .filter((u) => !needle || `${u.name} ${u.shortName} ${u.city}`.toLowerCase().includes(needle))
      .filter((u) => !country || u.country === country)
      .filter((u) => !course || u.courses.some((c) => c.course === course))
      .filter((u) => !nmc || (!u.placeholder && u.badges.some((b) => /NMC/i.test(b))))
      .filter((u) => {
        if (!fee) return true;
        const f = startingFee(u);
        if (fee === "tbc") return f === null;
        const [min, max] = fee.split("-").map(Number);
        return f !== null && f >= min && f <= max;
      })
      .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || Number(!!a.placeholder) - Number(!!b.placeholder));
  }, [q, country, course, fee, nmc]);

  const hasFilters = q || country || course || fee || nmc;

  return (
    <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="card space-y-4 p-5">
          <p className="flex items-center gap-2 font-semibold text-primary">
            <SlidersHorizontal className="size-4 text-accent" aria-hidden /> Filter universities
          </p>
          <div>
            <label htmlFor="f-q" className="label">Search</label>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-primary/40" aria-hidden />
              <input
                id="f-q"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onBlur={() => setParam("q", q.trim())}
                onKeyDown={(e) => e.key === "Enter" && setParam("q", q.trim())}
                placeholder="University name or city"
                className="input pl-9"
              />
            </div>
          </div>
          <div>
            <label htmlFor="f-country" className="label">Country</label>
            <Dropdown id="f-country" label="Country" value={country} onChange={(v) => setParam("country", v)} options={countryOpts} searchable searchPlaceholder="Search countries…" />
          </div>
          <div>
            <label htmlFor="f-course" className="label">Course</label>
            <Dropdown id="f-course" label="Course" value={course} onChange={(v) => setParam("course", v)} options={courseOpts} />
          </div>
          <fieldset>
            <legend className="label">Tuition per year</legend>
            <div className="space-y-1.5">
              {feeRanges.map((r) => (
                <label key={r.value} className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-primary hover:bg-surface">
                  <input type="radio" name="fee" value={r.value} checked={fee === r.value} onChange={() => setParam("fee", r.value)} className="accent-accent" />
                  {r.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-primary hover:bg-surface">
            <input type="checkbox" checked={nmc} onChange={(e) => setParam("nmc", e.target.checked ? "1" : "")} className="accent-accent" />
            NMC-compliant (verified) only
          </label>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQ("");
                router.replace(pathname, { scroll: false });
              }}
              className="btn-outline w-full py-2.5"
            >
              <RotateCcw className="size-4" aria-hidden /> Reset filters
            </button>
          )}
        </div>
      </aside>

      <div>
        <p className="mb-5 text-sm text-muted" aria-live="polite">
          Showing <strong className="text-primary">{results.length}</strong> of {universities.length} universities
        </p>
        {results.length ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((u) => (
              <UniversityCard key={u.slug} u={u} />
            ))}
          </div>
        ) : (
          <div className="card p-10 text-center">
            <p className="text-lg font-semibold text-primary">No universities match these filters.</p>
            <p className="mt-2 text-sm text-muted">Try a different country or budget, or ask a counsellor for options.</p>
          </div>
        )}
      </div>
    </div>
  );
}
