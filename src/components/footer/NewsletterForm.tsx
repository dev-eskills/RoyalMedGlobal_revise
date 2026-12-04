"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { toast } from "../Toaster";

/** "NMC updates & admission alerts" sign-up. Posts to /api/lead with type "newsletter". */
export default function NewsletterForm() {
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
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
        body: JSON.stringify({ ...data, type: "newsletter", page: window.location.pathname }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setStatus("done");
      toast("You're subscribed. We'll email NMC updates and admission alerts.");
    } catch (err) {
      setStatus("idle");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "done") {
    return (
      <p className="flex items-center gap-2 rounded-2xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-white" role="status">
        <Check className="size-4 shrink-0 text-gold" aria-hidden /> Thanks! You&apos;re on the list for NMC updates and admission alerts.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate={false}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={`${uid}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${uid}-email`}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-h-12 w-full flex-1 rounded-full border border-white/15 bg-white/[0.06] px-5 text-sm text-white placeholder:text-white/40 focus:border-gold/60 focus:bg-white/10 focus:outline-none"
        />
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button type="submit" disabled={status === "loading"} className="btn-gold min-h-12 shrink-0">
          {status === "loading" ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Send className="size-4" aria-hidden />}
          Subscribe
        </button>
      </div>
      <label className="mt-3 flex items-start gap-2.5 text-xs leading-relaxed text-white/60">
        <input type="checkbox" name="consent" value="yes" required className="mt-0.5 size-4 shrink-0 accent-[#F9BD24]" />
        <span>
          I agree to receive occasional emails from Royal Med Global and accept the{" "}
          <Link href="/privacy-policy" className="underline decoration-white/30 underline-offset-2 hover:text-white">
            Privacy Policy
          </Link>
          . Unsubscribe any time.
        </span>
      </label>
      {error && (
        <p className="mt-2 text-xs text-[#ffb4a8]" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
