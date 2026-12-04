"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import LeadForm from "./LeadForm";
import { site, stats } from "@/data/site";

type Ctx = { open: (source?: string) => void };
const LeadModalContext = createContext<Ctx>({ open: () => {} });

export function useLeadModal() {
  return useContext(LeadModalContext);
}

const AUTO_OPEN_MS = 20000;
const SEEN_KEY = "rmg-popup-seen";

export function LeadModalProvider({ children }: { children: React.ReactNode }) {
  const [source, setSource] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const open = useCallback((s = "Popup") => {
    sessionStorage.setItem(SEEN_KEY, "1");
    setSource(s);
  }, []);
  const close = useCallback(() => setSource(null), []);

  // Auto-open once per browser session after a short delay.
  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const id = window.setTimeout(() => {
      if (sessionStorage.getItem(SEEN_KEY) || window.location.pathname === "/contact") return;
      open("Auto popup");
    }, AUTO_OPEN_MS);
    return () => window.clearTimeout(id);
  }, [open]);

  useEffect(() => {
    if (!source) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    dialogRef.current?.querySelector<HTMLInputElement>("input[name=name]")?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [source, close]);

  return (
    <LeadModalContext.Provider value={{ open }}>
      {children}
      {source && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4" role="presentation">
          <button aria-label="Close" className="absolute inset-0 animate-fade-in bg-primary/60 backdrop-blur-sm" onClick={close} />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lead-modal-title"
            className="relative grid max-h-[94vh] w-full animate-pop-in overflow-hidden rounded-t-3xl bg-white shadow-lift sm:max-w-3xl sm:rounded-3xl md:grid-cols-[0.9fr_1.1fr]"
          >
            {/* Left visual panel */}
            <div className="relative hidden overflow-hidden bg-primary md:block">
              <Image src="/images/hero-campus.jpg" alt="" fill sizes="360px" className="object-cover opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-primary/10" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-4xl leading-none font-bold text-gold" aria-hidden>&ldquo;</p>
                <p className="text-sm font-medium italic">
                  A white coat is earned one honest decision at a time. Let&apos;s make the first one together.
                </p>
                <p className="mt-2 text-xs text-white/70">— {site.name}</p>
                <dl className="mt-5 grid grid-cols-3 gap-2 border-t border-white/15 pt-4">
                  {stats.slice(0, 3).map((s) => (
                    <div key={s.label}>
                      <dd className="text-lg font-bold text-gold">{s.value}{s.suffix}</dd>
                      <dt className="text-[9px] tracking-wide text-white/70 uppercase">{s.label}</dt>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Form */}
            <div className="overflow-y-auto">
              <div className="flex items-start justify-between gap-4 bg-primary px-6 py-5 text-white">
                <div>
                  <h2 id="lead-modal-title" className="text-xl font-bold">Get Free Counselling</h2>
                  <p className="text-xs text-white/70">Fill in your details and a counsellor will call you back.</p>
                </div>
                <button onClick={close} className="rounded-full bg-white/10 p-2 transition hover:rotate-90 hover:bg-white/20" aria-label="Close form">
                  <X className="size-4" />
                </button>
              </div>
              <div className="p-6">
                <LeadForm source={source} />
              </div>
            </div>
          </div>
        </div>
      )}
    </LeadModalContext.Provider>
  );
}

/** A button that opens the counselling modal. Usable from server components. */
export function OpenLeadModalButton({
  children,
  className,
  source,
}: {
  children: React.ReactNode;
  className?: string;
  source?: string;
}) {
  const { open } = useLeadModal();
  return (
    <button type="button" className={className} onClick={() => open(source)}>
      {children}
    </button>
  );
}
