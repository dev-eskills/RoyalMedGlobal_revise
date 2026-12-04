"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  Calculator,
  ChevronDown,
  FileCheck,
  Globe2,
  GraduationCap,
  Headset,
  Landmark,
  LogIn,
  Menu,
  MessageCircle,
  Phone,
  Plane,
  Scale,
  Stethoscope,
  Users,
  X,
} from "lucide-react";
import { mainNav, type MegaMenu, type NavIcon } from "@/data/nav";
import { site } from "@/data/site";
import { cn } from "@/lib/format";
import { useLeadModal } from "./LeadModal";
import Logo from "./Logo";

const icons: Record<NavIcon, typeof Phone> = {
  counselling: MessageCircle,
  courses: Stethoscope,
  universities: Landmark,
  globe: Globe2,
  eligibility: FileCheck,
  calculator: Calculator,
  scale: Scale,
  abroad: Plane,
  users: Users,
  admissions: GraduationCap,
};

const chipColors = [
  "bg-rose-50 text-rose-500",
  "bg-blue-50 text-accent",
  "bg-emerald-50 text-emerald-600",
  "bg-amber-50 text-amber-600",
];

function MegaPanel({ menu, open, onNavigate }: { menu: MegaMenu; open: boolean; onNavigate: () => void }) {
  const { open: openModal } = useLeadModal();
  const PanelIcon = icons[menu.icon];
  return (
    <div
      className={cn(
        "absolute inset-x-0 top-full origin-top border-t border-line bg-white shadow-lift transition-all duration-300 ease-out",
        open ? "visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-2 opacity-0",
      )}
    >
      <div className="mx-auto max-w-[1370px] px-6 py-7">
        <div className="mb-5 flex items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-gold/15 text-gold-dark">
              <PanelIcon className="size-5" aria-hidden />
            </span>
            <div>
              <p className="font-bold text-primary">{menu.title}</p>
              <p className="text-xs text-muted">{menu.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate();
              openModal(`Menu: ${menu.label}`);
            }}
            className="hidden items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-primary transition hover:border-primary md:flex"
          >
            <Headset className="size-4" aria-hidden /> Talk to a counsellor
          </button>
        </div>

        {menu.cards && (
          <ul className="grid grid-cols-4 gap-4">
            {menu.cards.map((c, i) => {
              const Icon = icons[c.icon ?? "counselling"];
              return (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    onClick={onNavigate}
                    className="group flex items-center gap-3 rounded-2xl border border-line p-4 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-lift"
                  >
                    <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", chipColors[i % chipColors.length])}>
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-sm font-bold text-primary group-hover:text-accent">{c.label}</span>
                      <span className="block text-xs text-muted">{c.description}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {menu.links && (
          <ul className={cn("grid gap-x-6", menu.cards ? "mt-5 grid-cols-5 gap-y-2" : "grid-cols-4 gap-y-5")}>
            {menu.links.map((l) => {
              const Icon = l.icon ? icons[l.icon] : null;
              return (
                <li key={l.href}>
                  <Link href={l.href} onClick={onNavigate} className="group block rounded-xl p-2 transition hover:bg-surface">
                    <span className="flex items-center gap-2 text-sm font-bold text-primary group-hover:text-accent">
                      {Icon && <Icon className="size-4 text-gold-dark" aria-hidden />}
                      {l.label}
                    </span>
                    {l.description && <span className="mt-0.5 block text-xs leading-snug text-muted">{l.description}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {menu.footerText && (
          <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
            <p className="text-sm text-muted">{menu.footerText}</p>
            <button
              type="button"
              onClick={() => {
                onNavigate();
                openModal(`Menu: ${menu.label}`);
              }}
              className="btn-primary px-4 py-2 text-xs"
            >
              Book Free Counselling <ArrowRight className="size-3.5" aria-hidden />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const { open } = useLeadModal();
  return (
    <div className="fixed inset-0 z-[90] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <button className="absolute inset-0 animate-fade-in bg-primary/50 backdrop-blur-sm" aria-label="Close menu" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm animate-slide-in-right flex-col bg-white shadow-lift">
        <div className="flex items-center justify-between border-b border-line p-4">
          <Logo compact />
          <button onClick={onClose} className="rounded-full p-2 hover:bg-surface" aria-label="Close menu">
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            <li>
              <Link href="/" onClick={onClose} className="block rounded-xl px-3 py-3 font-semibold hover:bg-surface">Home</Link>
            </li>
            {mainNav.map((item) =>
              "href" in item ? (
                <li key={item.label}>
                  <Link href={item.href} onClick={onClose} className="block rounded-xl px-3 py-3 font-semibold hover:bg-surface">
                    {item.label}
                  </Link>
                </li>
              ) : (
                <li key={item.label}>
                  <button
                    type="button"
                    aria-expanded={expanded === item.label}
                    onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-3 font-semibold hover:bg-surface"
                  >
                    {item.label}
                    <ChevronDown className={cn("size-4 transition-transform duration-300", expanded === item.label && "rotate-180")} aria-hidden />
                  </button>
                  <div className={cn("grid transition-all duration-300", expanded === item.label ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <ul className="mb-1 ml-3 space-y-0.5 overflow-hidden border-l-2 border-gold/40 pl-3">
                      {[...(item.cards ?? []), ...(item.links ?? [])].map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} onClick={onClose} className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-surface hover:text-primary">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ),
            )}
          </ul>
        </nav>
        <div className="space-y-2 border-t border-line p-4">
          <button
            className="btn-primary w-full"
            onClick={() => {
              onClose();
              open("Mobile menu");
            }}
          >
            Free Counselling
          </button>
          {site.phones.map((p) => (
            <a key={p.tel} href={`tel:${p.tel}`} className="btn-outline w-full">
              <Phone className="size-4" aria-hidden /> {p.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { open } = useLeadModal();
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menu]);

  const enter = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setMenu(label);
  };
  const leave = () => {
    closeTimer.current = window.setTimeout(() => setMenu(null), 120);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 bg-white/95 backdrop-blur-md transition-all duration-300",
          scrolled || menu ? "shadow-soft" : "",
        )}
        onMouseLeave={leave}
      >
        <div className={cn("mx-auto flex max-w-[1370px] items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6", scrolled ? "h-16 lg:h-[76px]" : "h-16 lg:h-[92px]")}>
          <Link href="/" className="shrink-0" aria-label={`${site.name} home`}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                if ("href" in item) {
                  const active = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <li key={item.label} onMouseEnter={() => setMenu(null)}>
                      <Link
                        href={item.href}
                        className={cn(
                          "relative rounded-full px-3 py-2 text-[15px] font-medium transition hover:text-primary xl:text-base",
                          active ? "text-primary" : "text-primary/70",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                }
                const isOpen = menu === item.label;
                return (
                  <li key={item.label} onMouseEnter={() => enter(item.label)}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setMenu(isOpen ? null : item.label)}
                      className={cn(
                        "flex items-center gap-1 rounded-full px-3 py-2 text-[15px] font-medium transition xl:text-base",
                        isOpen ? "bg-surface-2 text-primary" : "text-primary/70 hover:text-primary",
                      )}
                    >
                      {item.label}
                      <ChevronDown className={cn("size-4 transition-transform duration-300", isOpen && "rotate-180")} aria-hidden />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/tools/neet-eligibility" className="hidden items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold text-primary transition hover:border-primary xl:inline-flex">
              <LogIn className="size-4" aria-hidden /> For Students
            </Link>
            <button type="button" onClick={() => open("Header CTA")} className="hidden rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-accent sm:inline-flex">
              Enroll Now!
            </button>
            <button
              type="button"
              className="rounded-full p-2.5 text-primary hover:bg-surface lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>

        <div className="hidden lg:block" onMouseEnter={() => window.clearTimeout(closeTimer.current)}>
          {mainNav.map((item) =>
            "href" in item ? null : (
              <MegaPanel key={item.label} menu={item} open={menu === item.label} onNavigate={() => setMenu(null)} />
            ),
          )}
        </div>
      </header>
      {mobileOpen && <MobileMenu onClose={() => setMobileOpen(false)} />}
    </>
  );
}
