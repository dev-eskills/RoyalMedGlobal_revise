"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main")?.focus({ preventScroll: true });
      }}
      className="group inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 text-xs font-semibold text-white/80 transition hover:border-gold/60 hover:text-white"
    >
      Back to top
      <span className="grid size-6 place-items-center rounded-full bg-gold text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
        <ArrowUp className="size-3.5" aria-hidden />
      </span>
    </button>
  );
}
