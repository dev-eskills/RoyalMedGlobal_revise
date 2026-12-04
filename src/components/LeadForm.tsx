"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Loader2, Send } from "lucide-react";
import { primaryPhone } from "@/data/site";
import { cn } from "@/lib/format";
import Dropdown from "./Dropdown";
import { countryOptions, courseOptions } from "./selectOptions";
import { toast } from "./Toaster";

const countryOpts = countryOptions({ firstLabel: "Not sure yet", firstHint: "We'll help you choose", valueBy: "name" });
const leadCourseOpts = courseOptions({ firstLabel: null });

type Props = {
  /** Where the lead came from, e.g. "Home CTA" or "BITU eligibility". */
  source: string;
  /** compact = name, phone, NEET score, country only. */
  variant?: "full" | "compact";
  submitLabel?: string;
  defaultCountry?: string;
  defaultCourse?: string;
  className?: string;
  /** Extra context sent with the lead (e.g. eligibility result). */
  context?: string;
};

export default function LeadForm({
  source,
  variant = "full",
  submitLabel = "Get Free Counselling",
  defaultCountry = "",
  defaultCourse = "mbbs",
  className,
  context,
}: Props) {
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, context, source, page: window.location.pathname }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setStatus("done");
      toast("Thank you! A counsellor will contact you shortly.");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setStatus("error");
      setError(msg);
      toast(msg, "error");
    }
  }

  if (status === "done") {
    return (
      <div className={cn("flex animate-pop-in flex-col items-center gap-3 rounded-2xl bg-surface p-8 text-center", className)} role="status">
        <span className="tick-circle grid size-14 place-items-center rounded-full bg-gold/20">
          <svg viewBox="0 0 24 24" className="size-8 text-gold-dark" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <circle cx="12" cy="12" r="10" strokeWidth="2" opacity="0.35" />
            <path className="tick-path" d="m7.5 12.5 3 3 6-6.5" />
          </svg>
        </span>
        <p className="text-lg font-bold text-primary">Thank you, we&apos;ve received your details!</p>
        <p className="text-sm text-muted">
          A Royal Med Global counsellor will call or WhatsApp you shortly. Need us sooner? Call{" "}
          <a href={`tel:${primaryPhone.tel}`} className="font-semibold text-accent underline">{primaryPhone.label}</a>.
        </p>
      </div>
    );
  }

  const compact = variant === "compact";
  const id = (n: string) => `${uid}-${n}`;

  return (
    <form onSubmit={onSubmit} className={cn("grid gap-3 sm:grid-cols-2", compact && "sm:grid-cols-1", className)}>
      {/* Honeypot: hidden from people, bots fill it */}
      <div className="hidden" aria-hidden>
        <label htmlFor={id("company")}>Company</label>
        <input id={id("company")} type="text" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor={id("name")}>Full name *</label>
        <input id={id("name")} name="name" required minLength={2} maxLength={80} className="input" placeholder="Student's name" autoComplete="name" />
      </div>
      <div className={compact ? "sm:col-span-2" : ""}>
        <label className="label" htmlFor={id("phone")}>Phone / WhatsApp *</label>
        <input id={id("phone")} name="phone" required type="tel" inputMode="tel" pattern="[+0-9 \(\)\-]{10,18}" title="Enter a valid 10-digit mobile number" className="input" placeholder="+91 98765 43210" autoComplete="tel" suppressHydrationWarning />
      </div>
      {!compact && (
        <div>
          <label className="label" htmlFor={id("email")}>Email</label>
          <input id={id("email")} name="email" type="email" maxLength={120} className="input" placeholder="you@example.com" autoComplete="email" />
        </div>
      )}
      {!compact && (
        <div>
          <label className="label" htmlFor={id("city")}>City</label>
          <input id={id("city")} name="city" maxLength={60} className="input" placeholder="Indore" autoComplete="address-level2" />
        </div>
      )}
      <div>
        <label className="label" htmlFor={id("neet")}>NEET score</label>
        <input id={id("neet")} name="neetScore" type="number" min={0} max={720} className="input" placeholder="e.g. 420" />
      </div>
      <div className={compact ? "" : "sm:col-span-1"}>
        <label className="label" htmlFor={id("country")}>Preferred country</label>
        <Dropdown
          id={id("country")}
          name="country"
          label="Preferred country"
          defaultValue={defaultCountry}
          options={countryOpts}
          searchable
          searchPlaceholder="Search countries…"
        />
      </div>
      {!compact && (
        <div>
          <label className="label" htmlFor={id("course")}>Course</label>
          <Dropdown id={id("course")} name="course" label="Course" defaultValue={defaultCourse} options={leadCourseOpts} />
        </div>
      )}
      <div className="sm:col-span-2">
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-muted">
          <input type="checkbox" name="consent" value="yes" required className="mt-0.5 size-4 shrink-0 accent-[#0C1645]" />
          <span>
            I agree to be contacted by Royal Med Global by call, SMS, email or WhatsApp, and accept the{" "}
            <Link href="/privacy-policy" className="font-semibold text-accent underline" target="_blank">Privacy Policy</Link>. *
          </span>
        </label>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "loading"} className="btn-primary min-h-12 w-full">
          {status === "loading" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
          {status === "loading" ? "Sending…" : submitLabel}
        </button>
        {status === "error" && <p className="mt-2 text-sm text-rose-600" role="alert">{error}</p>}
      </div>
    </form>
  );
}
