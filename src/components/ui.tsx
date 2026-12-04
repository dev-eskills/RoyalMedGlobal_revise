import Reveal from "./Reveal";
import Image from "next/image";
import Link from "next/link";
import { blurProps } from "@/data/image-credits";
import { useId } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";
import type { FAQ } from "@/data/faqs";
import { cn } from "@/lib/format";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  light = false,
  className,
}: {
  eyebrow?: string;
  /** Wrap the highlighted words in <em> – they render in gold. */
  title: React.ReactNode;
  text?: React.ReactNode;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2
        className={cn(
          "mt-2 text-[28px] leading-tight font-bold tracking-tight text-balance sm:text-4xl [&_em]:text-gold [&_em]:not-italic",
          light ? "text-white" : "text-primary",
        )}
      >
        {title}
      </h2>
      {text && <p className={cn("mt-3 text-sm leading-relaxed text-pretty sm:text-base", light ? "text-white/70" : "text-muted")}>{text}</p>}
    </Reveal>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs">
      <ol className="flex flex-wrap items-center gap-1 text-white/70">
        <li><Link href="/" className="hover:text-white">Home</Link></li>
        {items.map((it) => (
          <li key={it.name} className="flex items-center gap-1">
            <ChevronRight className="size-3" aria-hidden />
            {it.href ? <Link href={it.href} className="hover:text-white">{it.name}</Link> : <span className="text-white">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  title,
  text,
  crumbs,
  eyebrow,
  children,
  image,
}: {
  title: React.ReactNode;
  text?: React.ReactNode;
  crumbs: { name: string; href?: string }[];
  eyebrow?: string;
  children?: React.ReactNode;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      {image && <Image src={image} alt="" aria-hidden fill priority sizes="100vw" className="object-cover opacity-25" {...blurProps(image)} />}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-accent/85" aria-hidden />
      <div className="absolute -top-24 -right-24 size-96 rounded-full bg-accent/50 blur-3xl" aria-hidden />
      <div className="absolute -bottom-32 left-1/3 size-80 rounded-full bg-gold/10 blur-3xl" aria-hidden />
      <div className="container-x relative py-14 sm:py-20">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="mt-6 text-xs font-semibold tracking-widest text-gold uppercase">{eyebrow}</p>}
        <h1 className={cn("max-w-3xl text-3xl font-bold tracking-tight text-balance sm:text-5xl", eyebrow ? "mt-2" : "mt-6")}>{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-base text-pretty text-white/80 sm:text-lg">{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function FaqList({ faqs, className }: { faqs: FAQ[]; className?: string }) {
  return (
    <div className={cn("space-y-3", className)}>
      {faqs.map((f, i) => (
        <details key={f.q} className="group card overflow-hidden open:shadow-lift" {...(i === 0 ? { open: true } : {})}>
          <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-semibold text-primary">
            {f.q}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-surface text-accent transition group-open:rotate-180">
              <ChevronDown className="size-4" aria-hidden />
            </span>
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** Gradient + pattern artwork for universities/countries without photos. */
export function PlaceholderArt({
  colors,
  label,
  sub,
  className,
}: {
  colors: [string, string];
  label: string;
  sub?: string;
  className?: string;
}) {
  const patternId = useId();
  return (
    <div
      className={cn("relative flex size-full items-end overflow-hidden", className)}
      style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
      aria-hidden
    >
      <svg className="absolute inset-0 size-full opacity-20" viewBox="0 0 200 120" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={patternId} width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.2" fill="white" />
          </pattern>
        </defs>
        <rect width="200" height="120" fill={`url(#${patternId})`} />
        <circle cx="170" cy="20" r="45" fill="white" opacity="0.25" />
        <path d="M0 95 Q 50 70 100 92 T 200 85 V120 H0 Z" fill="white" opacity="0.3" />
        {/* stylised building */}
        <g fill="white" opacity="0.55">
          <rect x="70" y="62" width="60" height="34" rx="2" />
          <polygon points="66,62 100,44 134,62" />
          <rect x="78" y="70" width="6" height="18" fill="currentColor" opacity="0.3" />
          <rect x="90" y="70" width="6" height="18" fill="currentColor" opacity="0.3" />
          <rect x="104" y="70" width="6" height="18" fill="currentColor" opacity="0.3" />
          <rect x="116" y="70" width="6" height="18" fill="currentColor" opacity="0.3" />
        </g>
      </svg>
      <div className="relative p-4 text-white">
        <p className="text-2xl font-bold tracking-tight drop-shadow">{label}</p>
        {sub && <p className="text-xs font-medium text-white/85">{sub}</p>}
      </div>
    </div>
  );
}
