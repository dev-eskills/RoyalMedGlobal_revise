"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Check, Heart, Home, Phone, Search, Share2, Stethoscope } from "lucide-react";
import { primaryPhone, site, whatsappLink } from "@/data/site";
import { useWishlist } from "@/lib/wishlist";
import { cn } from "@/lib/format";
import { WhatsAppIcon } from "./BrandIcons";
import { useLeadModal } from "./LeadModal";
import Mascot from "./Mascot";

function useWhatsAppHref(pathname: string) {
  const [href, setHref] = useState(() => whatsappLink("Hi Royal Med Global, I'd like free counselling for MBBS abroad."));
  useEffect(() => {
    // document.title is only known in the browser after render.
    const id = window.setTimeout(() => {
      const title = document.title.split("|")[0].trim();
      setHref(
        whatsappLink(
          `Hi Royal Med Global, I'm interested in "${title}" (page: ${window.location.origin}${pathname}). Please share details and guide me.`,
        ),
      );
    }, 300);
    return () => window.clearTimeout(id);
  }, [pathname]);
  return href;
}

function ShareButton() {
  const [copied, setCopied] = useState(false);
  async function share() {
    const data = { title: document.title, text: `${site.name}: MBBS abroad guidance`, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      }
    } catch {
      /* user cancelled */
    }
  }
  return (
    <button
      type="button"
      onClick={share}
      aria-label={copied ? "Link copied" : "Share this page"}
      className="grid size-12 place-items-center rounded-full bg-gold text-primary shadow-lift ring-4 ring-white/60 transition hover:scale-110"
    >
      {copied ? <Check className="size-5" /> : <Share2 className="size-5" />}
    </button>
  );
}

export default function FloatingActions() {
  const pathname = usePathname();
  const waHref = useWhatsAppHref(pathname);
  const { open } = useLeadModal();
  const { list } = useWishlist();

  const tabs = [
    { href: "/", label: "Home", Icon: Home, active: pathname === "/" },
    { href: "/courses", label: "Courses", Icon: Stethoscope, active: pathname.startsWith("/courses") },
    null,
    { href: "/universities", label: "Explore", Icon: Search, active: pathname.startsWith("/universities") },
    { href: "/wishlist", label: "Wishlist", Icon: Heart, active: pathname === "/wishlist", badge: list.length },
  ];

  return (
    <>
      {/* Left floating stack: share, call, WhatsApp */}
      <div className="fixed bottom-28 left-4 z-50 flex flex-col gap-3 md:bottom-6 md:left-5">
        <ShareButton />
        <a
          href={`tel:${primaryPhone.tel}`}
          aria-label={`Call ${primaryPhone.label}`}
          className="group relative grid size-12 place-items-center rounded-full bg-primary text-white shadow-lift ring-4 ring-white/60 transition hover:scale-110 active:scale-95"
        >
          <Phone className="size-5" />
          <span className="fab-tip pointer-events-none absolute top-1/2 left-full ml-3 hidden -translate-y-1/2 rounded-lg bg-primary px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white shadow-soft md:block" aria-hidden>
            Call us
          </span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative grid size-12 place-items-center rounded-full bg-wa text-white shadow-lift ring-4 ring-white/60 transition hover:scale-110 active:scale-95"
        >
          <span className="fab-tip pointer-events-none absolute top-1/2 left-full ml-3 hidden -translate-y-1/2 rounded-lg bg-primary px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white shadow-soft md:block" aria-hidden>
            Chat on WhatsApp
          </span>
          <span className="absolute inset-0 animate-ping rounded-full bg-wa/40 [animation-duration:2.6s]" aria-hidden />
          <WhatsAppIcon className="relative size-6" />
        </a>
      </div>

      <Mascot />

      {/* Mobile bottom bar */}
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-5 items-end rounded-3xl border border-line bg-white/95 px-1 pt-2 pb-2 shadow-lift backdrop-blur md:hidden"
        style={{ marginBottom: "env(safe-area-inset-bottom)" }}
      >
        {tabs.map((t) =>
          t === null ? (
            <button
              key="counsel"
              type="button"
              onClick={() => open("Mobile bar")}
              className="-mt-8 flex flex-col items-center gap-1 text-[11px] font-semibold text-primary"
            >
              <span className="grid size-14 place-items-center rounded-full bg-gold text-primary shadow-gold ring-4 ring-white">
                <Phone className="size-6" aria-hidden />
              </span>
              Counsel
            </button>
          ) : (
            <Link key={t.href} href={t.href} className="flex flex-col items-center gap-1 text-[11px] font-medium" aria-current={t.active ? "page" : undefined}>
              <span className={cn("relative grid h-9 w-11 place-items-center rounded-xl transition", t.active ? "bg-surface-2 text-primary" : "text-muted")}>
                <t.Icon className="size-5" aria-hidden />
                {!!t.badge && (
                  <span className="absolute -top-0.5 right-0.5 grid size-4 place-items-center rounded-full bg-rose-500 text-[9px] font-bold text-white">{t.badge}</span>
                )}
              </span>
              <span className={t.active ? "text-primary" : "text-muted"}>{t.label}</span>
            </Link>
          ),
        )}
      </nav>
    </>
  );
}
