"use client";

import Link from "next/link";
import Script from "next/script";
import { useCallback, useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";
import { cn } from "@/lib/format";

type Consent = { analytics: boolean; marketing: boolean };
const COOKIE = "rmg_consent";
const MAX_AGE = 60 * 60 * 24 * 182; // ~6 months

// Validated so nothing unexpected is ever injected into the inline scripts below.
const rawGa = process.env.NEXT_PUBLIC_GA_ID ?? "";
const rawPixel = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
const GA_ID = /^G-[A-Z0-9]{4,20}$/.test(rawGa) ? rawGa : undefined;
const PIXEL_ID = /^\d{6,20}$/.test(rawPixel) ? rawPixel : undefined;

function readConsent(): Consent | null {
  const m = document.cookie.match(/(?:^|; )rmg_consent=([^;]*)/);
  if (!m) return null;
  try {
    const v = JSON.parse(decodeURIComponent(m[1])) as Consent;
    return { analytics: !!v.analytics, marketing: !!v.marketing };
  } catch {
    return null;
  }
}

function writeConsent(c: Consent) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE}=${encodeURIComponent(JSON.stringify({ ...c, t: Date.now() }))}; Max-Age=${MAX_AGE}; Path=/; SameSite=Lax${secure}`;
}

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void };

function Toggle({ checked, onChange, disabled, label }: { checked: boolean; onChange?: (v: boolean) => void; disabled?: boolean; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn("relative h-7 w-12 shrink-0 rounded-full transition", checked ? "bg-primary" : "bg-line", disabled && "opacity-60")}
    >
      <span className={cn("absolute top-1 size-5 rounded-full bg-white shadow transition-all", checked ? "left-6" : "left-1")} />
    </button>
  );
}

export default function CookieConsent() {
  const [consent, setConsent] = useState<Consent | null>(null);
  const [banner, setBanner] = useState(false);
  const [prefs, setPrefs] = useState(false);
  const [draft, setDraft] = useState<Consent>({ analytics: false, marketing: false });

  useEffect(() => {
    const c = readConsent();
    // Reading a browser-only cookie after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(c);
    setBanner(!c);
    const open = () => {
      setDraft(readConsent() ?? { analytics: false, marketing: false });
      setPrefs(true);
    };
    window.addEventListener("rmg-open-cookie-settings", open);
    return () => window.removeEventListener("rmg-open-cookie-settings", open);
  }, []);

  const save = useCallback((c: Consent) => {
    writeConsent(c);
    setConsent(c);
    setBanner(false);
    setPrefs(false);
    const w = window as GtagWindow;
    w.gtag?.("consent", "update", {
      analytics_storage: c.analytics ? "granted" : "denied",
      ad_storage: c.marketing ? "granted" : "denied",
      ad_user_data: c.marketing ? "granted" : "denied",
      ad_personalization: c.marketing ? "granted" : "denied",
    });
  }, []);

  useEffect(() => {
    if (!prefs) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPrefs(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [prefs]);

  return (
    <>
      {/* Analytics & marketing scripts load ONLY after consent. */}
      {GA_ID && consent?.analytics && (
        <>
          <Script id="ga-consent" strategy="afterInteractive">{`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });
            gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: '${consent.marketing ? "granted" : "denied"}', ad_user_data: '${consent.marketing ? "granted" : "denied"}', ad_personalization: '${consent.marketing ? "granted" : "denied"}' });
            gtag('js', new Date());
            gtag('config', '${GA_ID}', { anonymize_ip: true });
          `}</Script>
          <Script id="ga-lib" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        </>
      )}
      {PIXEL_ID && consent?.marketing && (
        <Script id="meta-pixel" strategy="afterInteractive">{`
          !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${PIXEL_ID}'); fbq('track', 'PageView');
        `}</Script>
      )}

      {banner && !prefs && (
        <div role="region" aria-label="Cookie consent" className="fixed inset-x-3 bottom-24 z-[95] mx-auto max-w-3xl animate-fade-up rounded-2xl border border-line bg-white p-5 shadow-lift md:bottom-6 md:left-24">
          <div className="flex gap-3">
            <Cookie className="mt-0.5 size-6 shrink-0 text-gold-dark" aria-hidden />
            <div className="flex-1">
              <p className="font-bold text-primary">We value your privacy</p>
              <p className="mt-1 text-sm text-muted">
                We use necessary cookies to run this site and, with your consent, analytics and marketing cookies to improve it. See our{" "}
                <Link href="/cookie-policy" className="font-semibold text-accent underline">Cookie Policy</Link>.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => save({ analytics: true, marketing: true })} className="btn-primary min-h-11 px-5 py-2">Accept all</button>
                <button type="button" onClick={() => save({ analytics: false, marketing: false })} className="btn-outline min-h-11 px-5 py-2">Reject non-essential</button>
                <button
                  type="button"
                  onClick={() => {
                    setDraft({ analytics: false, marketing: false });
                    setPrefs(true);
                  }}
                  className="min-h-11 px-3 text-sm font-semibold text-primary underline underline-offset-4"
                >
                  Preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {prefs && (
        <div className="fixed inset-0 z-[120] flex items-end justify-center sm:items-center sm:p-4">
          <button aria-label="Close" className="absolute inset-0 animate-fade-in bg-primary/60" onClick={() => setPrefs(false)} />
          <div role="dialog" aria-modal="true" aria-labelledby="cookie-prefs-title" className="relative w-full max-w-lg animate-pop-in rounded-t-3xl bg-white p-6 shadow-lift sm:rounded-3xl">
            <div className="flex items-center justify-between">
              <h2 id="cookie-prefs-title" className="text-xl font-bold text-primary">Cookie preferences</h2>
              <button type="button" onClick={() => setPrefs(false)} className="grid size-11 place-items-center rounded-full hover:bg-surface" aria-label="Close cookie preferences">
                <X className="size-5" />
              </button>
            </div>
            <ul className="mt-5 divide-y divide-line">
              {[
                { k: "necessary", t: "Necessary", d: "Required for the site to work and to remember your choices. Always on." },
                { k: "analytics", t: "Analytics", d: "Google Analytics 4: anonymous usage statistics." },
                { k: "marketing", t: "Marketing", d: "Meta Pixel: measures our advertising." },
              ].map((row) => (
                <li key={row.k} className="flex items-center justify-between gap-4 py-4">
                  <div>
                    <p className="font-semibold text-primary">{row.t}</p>
                    <p className="text-xs text-muted">{row.d}</p>
                  </div>
                  {row.k === "necessary" ? (
                    <Toggle checked disabled label="Necessary cookies (always on)" />
                  ) : (
                    <Toggle
                      label={`${row.t} cookies`}
                      checked={draft[row.k as keyof Consent]}
                      onChange={(v) => setDraft((d) => ({ ...d, [row.k]: v }))}
                    />
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={() => save(draft)} className="btn-primary min-h-11 flex-1">Save preferences</button>
              <button type="button" onClick={() => save({ analytics: true, marketing: true })} className="btn-outline min-h-11 flex-1">Accept all</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
