"use client";

import { useRef, useState } from "react";
import { useActiveRect } from "@/lib/useActiveRect";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { serviceIcons } from "./serviceIcons";
import { services } from "@/data/services";
import { cn } from "@/lib/format";
import { useLeadModal } from "./LeadModal";


export default function ServicesTabs() {
  const [active, setActive] = useState(0);
  const { open } = useLeadModal();
  const s = services[active];
  const Icon = serviceIcons[s.icon];
  const listRef = useRef<HTMLDivElement>(null);
  const pill = useActiveRect(listRef, active);
  return (
    <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
      <div ref={listRef} role="tablist" aria-label="Our services" aria-orientation="vertical" className="no-scrollbar relative -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
        {pill && (
          <span
            aria-hidden
            className="absolute top-0 left-0 rounded-xl bg-primary shadow-lift transition-[transform,width,height] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
            style={{ width: pill.w, height: pill.h, transform: `translate(${pill.x}px, ${pill.y}px)` }}
          />
        )}
        {services.map((svc, i) => {
          const TabIcon = serviceIcons[svc.icon];
          const selected = i === active;
          return (
            <button
              key={svc.slug}
              role="tab"
              id={`svc-tab-${svc.slug}`}
              aria-selected={selected}
              aria-controls="svc-panel"
              onClick={() => setActive(i)}
              className={cn(
                "relative flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm font-semibold whitespace-nowrap transition-colors duration-300",
                selected
                  ? pill
                    ? "border-transparent bg-transparent text-white"
                    : "border-primary bg-primary text-white shadow-lift"
                  : "border-line bg-white text-primary hover:border-primary/30 hover:bg-surface",
              )}
            >
              <TabIcon className={cn("size-4", selected ? "text-gold" : "text-muted")} aria-hidden />
              {svc.title}
            </button>
          );
        })}
      </div>
      <div id="svc-panel" role="tabpanel" aria-labelledby={`svc-tab-${s.slug}`} className="card p-6 sm:p-8">
        <div key={s.slug} className="animate-fade-up">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold-dark">
              <Icon className="size-5" aria-hidden />
            </span>
            <span className="text-[11px] font-bold tracking-[0.14em] text-gold-dark uppercase">
              Step {active + 1} of {services.length}
            </span>
          </div>
          <h3 className="mt-5 text-xl font-bold text-primary sm:text-2xl">{s.title}: {s.short}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">{s.description}</p>
          <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {s.bullets.map((b) => (
              <li key={b} className="flex gap-2.5 text-sm text-primary">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden /> {b}
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => open(`Service: ${s.title}`)} className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-dark transition hover:gap-2.5 hover:text-primary">
            Get Started <ArrowRight className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
