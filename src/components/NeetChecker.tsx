"use client";

import { useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { universities } from "@/data/universities";
import { UniversityCard } from "./cards";
import LeadForm from "./LeadForm";
import { cn } from "@/lib/format";

const categories = [
  { value: "general", label: "General / EWS", min: 50 },
  { value: "obc", label: "OBC (non-creamy layer)", min: 40 },
  { value: "sc", label: "SC", min: 40 },
  { value: "st", label: "ST", min: 40 },
  { value: "pwd-general", label: "PwD (General)", min: 45 },
  { value: "pwd-reserved", label: "PwD (SC/ST/OBC)", min: 40 },
];

type Result = { eligible: boolean; checks: { label: string; ok: boolean; detail: string }[] };

/** Completed age on 31 December of the admission year (every birthday in that year has passed). */
function ageOnDec31(dob: string, year: number) {
  return year - Number(dob.slice(0, 4));
}

export default function NeetChecker({ defaultYear }: { defaultYear: number }) {
  const [result, setResult] = useState<Result | null>(null);
  const [summary, setSummary] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const qualified = fd.get("qualified") === "yes";
    const score = String(fd.get("score") ?? "");
    const cat = categories.find((c) => c.value === fd.get("category")) ?? categories[0];
    const pcb = Number(fd.get("pcb"));
    const dob = String(fd.get("dob"));
    const year = Number(fd.get("year"));
    const subjects = fd.get("subjects") === "on";
    const age = ageOnDec31(dob, year);

    const checks = [
      { label: "NEET-UG qualified", ok: qualified, detail: qualified ? `Qualified${score ? ` (score ${score}/720)` : ""}` : "You must be NEET-UG qualified (qualifying percentile for your category)." },
      { label: `PCB aggregate ≥ ${cat.min}%`, ok: pcb >= cat.min, detail: `Your PCB: ${pcb}% · Required for ${cat.label}: ${cat.min}%` },
      { label: "Age 17+ by 31 December", ok: age >= 17, detail: `You will be ${age} on 31 Dec ${year}.` },
      { label: "Physics, Chemistry, Biology & English in Class 12", ok: subjects, detail: subjects ? "Subjects confirmed." : "These subjects are mandatory under NMC rules." },
    ];
    const eligible = checks.every((c) => c.ok);
    setResult({ eligible, checks });
    setSummary(`Eligibility: ${eligible ? "ELIGIBLE" : "NOT ELIGIBLE"}; NEET qualified=${qualified}; score=${score || "-"}; category=${cat.label}; PCB=${pcb}%; age on 31 Dec ${year}=${age}`);
    window.setTimeout(() => document.getElementById("result")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  const matches = universities.filter((u) => u.courses.some((c) => c.course === "mbbs")).sort((a, b) => Number(!!b.featured) - Number(!!a.featured)).slice(0, 6);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
      <form onSubmit={onSubmit} className="card space-y-5 p-6 sm:p-8">
        <fieldset>
          <legend className="label">Have you qualified NEET-UG? *</legend>
          <div className="mt-1 grid grid-cols-2 gap-3">
            {[["yes", "Yes, qualified"], ["no", "No / awaiting"]].map(([v, l]) => (
              <label key={v} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-line px-4 text-sm has-[:checked]:border-primary has-[:checked]:bg-surface">
                <input type="radio" name="qualified" value={v} required defaultChecked={v === "yes"} className="accent-[#0C1645]" /> {l}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="nc-score" className="label">NEET score (out of 720)</label>
            <input id="nc-score" name="score" type="number" min={0} max={720} className="input" placeholder="e.g. 410" />
          </div>
          <div>
            <label htmlFor="nc-cat" className="label">Category *</label>
            <select id="nc-cat" name="category" className="input" required>
              {categories.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="nc-pcb" className="label">Class 12 PCB aggregate (%) *</label>
            <input id="nc-pcb" name="pcb" type="number" min={0} max={100} step="0.01" required className="input" placeholder="e.g. 62" />
          </div>
          <div>
            <label htmlFor="nc-dob" className="label">Date of birth *</label>
            <input id="nc-dob" name="dob" type="date" required className="input" />
          </div>
          <div>
            <label htmlFor="nc-year" className="label">Admission year *</label>
            <select id="nc-year" name="year" defaultValue={defaultYear} className="input">
              {[defaultYear, defaultYear + 1, defaultYear + 2].map((y) => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>
        <label className="flex items-start gap-3 text-sm text-primary">
          <input type="checkbox" name="subjects" defaultChecked className="mt-0.5 size-4 accent-[#0C1645]" />
          I studied Physics, Chemistry, Biology/Biotechnology and English in Class 12
        </label>
        <div className="flex gap-3">
          <button type="submit" className="btn-primary min-h-12 flex-1">Check eligibility</button>
          <button type="reset" onClick={() => setResult(null)} className="btn-outline min-h-12" aria-label="Reset form"><RotateCcw className="size-4" aria-hidden /></button>
        </div>
        <p className="text-xs text-muted">Based on NMC FMGL Regulations 2021 and NEET-UG eligibility norms. Indicative only; rules can change, so always confirm with the latest NMC notification.</p>
      </form>

      <div id="result" aria-live="polite">
        {!result ? (
          <div className="card flex h-full flex-col items-center justify-center bg-surface p-8 text-center">
            <p className="text-lg font-bold text-primary">Your result will appear here</p>
            <p className="mt-2 text-sm text-muted">We check NEET qualification, PCB marks by category, age and subjects.</p>
          </div>
        ) : (
          <div className="space-y-5 animate-pop-in">
            <div className={cn("rounded-2xl p-6 text-white", result.eligible ? "bg-gradient-to-br from-primary to-accent" : "bg-gradient-to-br from-rose-700 to-rose-500")}>
              <p className="flex items-center gap-2 text-2xl font-bold">
                {result.eligible ? <CheckCircle2 className="size-7 text-gold" aria-hidden /> : <XCircle className="size-7" aria-hidden />}
                {result.eligible ? "You appear eligible!" : "Not eligible yet"}
              </p>
              <p className="mt-1 text-sm text-white/80">{result.eligible ? "You meet the NMC criteria for MBBS abroad. Here are matching universities." : "See what's missing below. A counsellor can suggest the best path forward."}</p>
            </div>
            <ul className="card divide-y divide-line">
              {result.checks.map((c) => (
                <li key={c.label} className="flex gap-3 p-4">
                  {c.ok ? <CheckCircle2 className="size-5 shrink-0 text-emerald-600" aria-hidden /> : <XCircle className="size-5 shrink-0 text-rose-600" aria-hidden />}
                  <span><span className="block text-sm font-semibold text-primary">{c.label}</span><span className="text-xs text-muted">{c.detail}</span></span>
                </li>
              ))}
            </ul>
            <div className="card p-5">
              <p className="mb-4 font-bold text-primary">Request a call back</p>
              <LeadForm source="NEET eligibility checker" variant="compact" context={summary} submitLabel="Get a call back" />
            </div>
          </div>
        )}
      </div>

      {result?.eligible && (
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-primary">Matching universities</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{matches.map((u) => <UniversityCard key={u.slug} u={u} />)}</div>
        </div>
      )}
    </div>
  );
}
