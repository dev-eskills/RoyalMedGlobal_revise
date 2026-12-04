"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Clock, FileCheck, FileUp, GraduationCap, ListChecks, MessagesSquare, Plane } from "lucide-react";
import { journeySteps } from "@/data/services";
import { OpenLeadModalButton } from "./LeadModal";
import { cn } from "@/lib/format";

const icons = [MessagesSquare, ListChecks, FileUp, FileCheck, Plane, GraduationCap];

/* Desktop path geometry, in viewBox units (1200 × 120). The grid has a 5% gutter
   each side and six equal columns, so node i sits at 12.5% + 15%·i of the width. */
const VB_W = 1200;
const VB_H = 120;
const MID = 60;
const nodeX = journeySteps.map((_, i) => VB_W * (0.125 + 0.15 * i));
const bendDir = (i: number) => (i % 2 === 0 ? -1 : 1); // segment after node i bends up (-1) or down (1)
const PATH = (() => {
  let d = `M 24 ${MID} L ${nodeX[0]} ${MID}`;
  for (let i = 0; i < nodeX.length - 1; i++) {
    const c = MID + bendDir(i) * 44;
    d += ` C ${nodeX[i] + 72} ${c} ${nodeX[i + 1] - 72} ${c} ${nodeX[i + 1]} ${MID}`;
  }
  return d;
})();

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const pad = (i: number) => String(i + 1).padStart(2, "0");

/**
 * "Your Journey" timeline. Desktop (lg+): a curving path with six nodes and cards
 * alternating above and below; the gold stroke and a small plane follow the scroll.
 * Below lg: a vertical rail on the left with the cards to the right.
 *
 * Hydration-safe: server and first client render use progress 0 and no reached
 * nodes; everything else is set after mount. The scroll handler writes transforms
 * and stroke offsets straight to refs (no re-render per frame); React state only
 * changes when another node is reached. Reduced motion: full line, all cards, no
 * movement (CSS in globals.css plus progress pinned to 1).
 */
export default function JourneyTimeline() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const progRef = useRef<SVGPathElement>(null);
  const deskPlaneRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const mobPlaneRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [reached, setReached] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const path = pathRef.current;
    if (!wrap || !path) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Fraction of the path length at which each desktop node sits (x is fixed in viewBox units).
    const total = path.getTotalLength();
    const lengthAtX = (x: number) => {
      let lo = 0;
      let hi = total;
      for (let k = 0; k < 24; k++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).x < x) lo = mid;
        else hi = mid;
      }
      return hi;
    };
    const deskFractions = nodeX.map((x) => lengthAtX(x) / total);

    let best = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const still = reduce.matches;
      let count = 0;

      if (desktop.matches) {
        const r = wrap.getBoundingClientRect();
        const p = still ? 1 : clamp((vh * 0.85 - r.top) / (vh * 0.4 + r.height * 0.5));
        progRef.current?.style.setProperty("stroke-dashoffset", String(1 - p));
        const box = path.closest("svg")!.getBoundingClientRect();
        const sx = box.width / VB_W;
        const sy = box.height / VB_H;
        const at = Math.max(0.5, p * total);
        const a = path.getPointAtLength(at);
        const b = path.getPointAtLength(Math.max(0, at - 2));
        const angle = (Math.atan2((a.y - b.y) * sy, (a.x - b.x) * sx) * 180) / Math.PI;
        if (deskPlaneRef.current) {
          deskPlaneRef.current.style.transform = `translate(${a.x * sx}px, ${a.y * sy}px) rotate(${angle}deg)`;
          // The plane "lands" on the final node: fade it out at the end of the path.
          deskPlaneRef.current.style.opacity = p > 0.94 ? "0" : "";
        }
        count = deskFractions.filter((f) => f <= p + 0.004).length;
      } else if (railRef.current) {
        // Rail runs from the first node's centre to the last node's centre.
        const rail = railRef.current;
        const ends = [nodeRefs.current[0], nodeRefs.current[nodeRefs.current.length - 1]].map((n) => {
          const nr = n!.getBoundingClientRect();
          return nr.top + nr.height / 2;
        });
        const wr = wrap.getBoundingClientRect();
        rail.style.top = `${ends[0] - wr.top}px`;
        rail.style.bottom = "auto";
        rail.style.height = `${ends[1] - ends[0]}px`;
        const r = rail.getBoundingClientRect();
        const p = still ? 1 : clamp((vh * 0.6 - r.top) / r.height);
        if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`;
        if (mobPlaneRef.current) {
          mobPlaneRef.current.style.transform = `translateY(${p * r.height}px) rotate(90deg)`;
          mobPlaneRef.current.style.opacity = p > 0.97 ? "0" : "";
        }
        count = nodeRefs.current.filter((n) => {
          if (!n) return false;
          const nr = n.getBoundingClientRect();
          return nr.top + nr.height / 2 - r.top <= p * r.height + 2;
        }).length;
      }

      // Once a step is revealed it stays revealed, even when scrolling back up.
      if (count > best) {
        best = count;
        setReached(count);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    frame = requestAnimationFrame(() => {
      update();
      setReady(true);
    });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    desktop.addEventListener("change", schedule);
    reduce.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      desktop.removeEventListener("change", schedule);
      reduce.removeEventListener("change", schedule);
    };
  }, []);

  const last = journeySteps.length - 1;

  return (
    <div
      ref={wrapRef}
      className="relative mt-12 lg:mt-14 lg:grid lg:grid-cols-[5%_repeat(6,minmax(0,1fr))_5%] lg:grid-rows-[auto_120px_auto]"
    >
      {/* ---------- Desktop path (row 2, full width) ---------- */}
      <div className="relative hidden lg:col-[1/-1] lg:row-start-2 lg:block" aria-hidden>
        <svg className="absolute inset-0 size-full overflow-visible" viewBox={`0 0 ${VB_W} ${VB_H}`} preserveAspectRatio="none">
          <defs>
            <linearGradient id="jt-gold" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#f9bd24" />
              <stop offset="1" stopColor="#e0a50f" />
            </linearGradient>
          </defs>
          <path ref={pathRef} d={PATH} fill="none" stroke="#0c1645" strokeOpacity="0.28" strokeWidth="2" strokeDasharray="6 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path
            ref={progRef}
            className="jt-progress"
            d={PATH}
            fill="none"
            stroke="url(#jt-gold)"
            strokeWidth="4"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1}
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* Indicative timings on the bends */}
        {journeySteps.slice(0, -1).map((s, i) => (
          <span
            key={s.title}
            className="jt-pill absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full border border-line bg-white/95 px-2.5 py-1 text-[10.5px] font-semibold whitespace-nowrap text-primary shadow-sm"
            style={{ left: `${(nodeX[i] + nodeX[i + 1]) / 2 / (VB_W / 100)}%`, top: MID + bendDir(i) * 33 }}
            data-on={reached > i + 1 ? "" : undefined}
          >
            <Clock className="size-3 text-gold-dark" aria-hidden />
            {s.next}
          </span>
        ))}

        <div ref={deskPlaneRef} className={cn("jt-plane absolute top-0 left-0", ready ? "opacity-100" : "opacity-0")} style={{ transform: `translate(24px, ${MID}px)` }}>
          <span className="-mt-[18px] -ml-[18px] grid size-9 place-items-center rounded-full bg-gold text-primary shadow-[0_6px_18px_-4px_rgb(224_165_15/0.7)] ring-4 ring-white">
            <Plane className="size-4 rotate-45" aria-hidden />
          </span>
        </div>
      </div>

      {/* ---------- Mobile / tablet rail ---------- */}
      <div ref={railRef} className="absolute top-10 bottom-40 left-[27px] w-0 lg:hidden" aria-hidden>
        <span className="absolute inset-y-0 -left-px border-l-2 border-dashed border-primary/25" />
        <div ref={fillRef} className="jt-fill absolute inset-y-0 -left-[2px] w-1 origin-top rounded-full bg-gradient-to-b from-gold to-gold-dark" style={{ transform: "scaleY(0)" }} />
        <div ref={mobPlaneRef} className={cn("jt-plane absolute top-0 left-0", ready ? "opacity-100" : "opacity-0")} style={{ transform: "translateY(0px) rotate(90deg)" }}>
          <span className="-mt-4 -ml-4 grid size-8 place-items-center rounded-full bg-gold text-primary shadow-md ring-4 ring-white">
            <Plane className="size-3.5 rotate-45" aria-hidden />
          </span>
        </div>
      </div>

      {/* ---------- Steps ---------- */}
      <ol className="space-y-6 pl-[76px] lg:col-[2/8] lg:row-[1/4] lg:grid lg:grid-cols-subgrid lg:grid-rows-subgrid lg:space-y-0 lg:pl-0">
        {journeySteps.map((s, i) => {
          const Icon = icons[i];
          const on = reached > i;
          const above = i % 2 === 0;
          const final = i === last;
          return (
            <li key={s.title} className="group relative lg:row-span-3 lg:grid lg:grid-rows-subgrid">
              {/* Node */}
              <span
                ref={(el) => {
                  nodeRefs.current[i] = el;
                }}
                data-on={on ? "" : undefined}
                className={cn(
                  "jt-node absolute top-3 -left-[76px] z-10 grid place-items-center rounded-full p-[3px] shadow-[0_10px_24px_-10px_rgb(12_22_69/0.55)] transition-[scale] duration-300 group-hover:scale-110 lg:static lg:row-start-2 lg:place-self-center",
                  final ? "size-14 bg-gradient-to-br from-gold via-[#ffd86b] to-gold-dark lg:size-[74px]" : "size-14 bg-gradient-to-br from-primary to-accent lg:size-16",
                )}
              >
                <span className="pointer-events-none absolute -inset-2 rounded-full bg-gold/30 opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
                <span className={cn("relative grid size-full place-items-center rounded-full", final ? "bg-primary text-gold" : "bg-white text-primary")}>
                  <Icon className={cn("transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110", final ? "size-6 lg:size-8" : "size-5 lg:size-6")} aria-hidden />
                </span>
              </span>

              {/* Card */}
              <div
                className={cn(
                  "relative lg:mx-[-30%]",
                  above ? "lg:row-start-1 lg:self-end lg:pb-6" : "lg:row-start-3 lg:self-start lg:pt-6",
                )}
              >
                <span
                  className={cn(
                    "absolute left-1/2 hidden h-6 border-l-2 border-dashed border-gold/60 transition-opacity duration-500 lg:block",
                    above ? "bottom-0" : "top-0",
                    on ? "opacity-100" : "opacity-0 motion-reduce:opacity-100",
                  )}
                  aria-hidden
                />
                <article
                  data-jt-card=""
                  data-reveal={above ? "up" : "rise"}
                  data-shown={on ? "" : undefined}
                  className={cn(
                    "relative rounded-2xl border bg-white/85 p-5 shadow-[0_2px_6px_rgb(12_22_69/0.05),0_16px_36px_-18px_rgb(12_22_69/0.3)] backdrop-blur-md group-hover:-translate-y-1.5 group-hover:border-gold/60 group-hover:shadow-[0_0_0_4px_rgb(249_189_36/0.15),0_22px_44px_-18px_rgb(12_22_69/0.4)]",
                    final ? "border-gold/50" : "border-white/70 ring-1 ring-line",
                  )}
                >
                  <span className="inline-flex items-center rounded-full bg-gold/20 px-2.5 py-0.5 text-[10.5px] font-bold tracking-wide text-gold-dark uppercase">Step {pad(i)}</span>
                  <h3 className="mt-2 text-lg leading-snug font-bold text-primary">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted">{s.text}</p>
                  <p className="mt-3 text-[10.5px] font-bold tracking-[0.12em] text-primary/60 uppercase">What we handle</p>
                  <ul className="mt-1.5 space-y-1">
                    {s.handles.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-[13px] text-primary/85">
                        <Check className="mt-0.5 size-3.5 shrink-0 text-gold-dark" strokeWidth={3} aria-hidden />
                        {h}
                      </li>
                    ))}
                  </ul>
                  {s.next && (
                    <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold text-primary/75 lg:hidden">
                      <Clock className="size-3 text-gold-dark" aria-hidden /> Next step: {s.next}*
                    </p>
                  )}
                  {final && (
                    <OpenLeadModalButton source="Journey" className="btn-gold mt-4 w-full px-4 py-2.5 text-sm sm:w-auto">
                      Start Your Journey <ArrowRight className="size-4" aria-hidden />
                    </OpenLeadModalButton>
                  )}
                </article>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs text-muted lg:col-[1/-1] lg:mt-8">
        <Clock className="size-3.5 shrink-0 text-gold-dark" aria-hidden />
        <span>
          <span className="hidden lg:inline">Timings on the path</span>
          <span className="lg:hidden">*Timings</span> are indicative and vary by country, university and intake.
        </span>
      </p>
    </div>
  );
}
