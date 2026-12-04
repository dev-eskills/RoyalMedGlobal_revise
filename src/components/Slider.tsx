"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/format";
import Reveal from "./Reveal";

/**
 * Horizontal carousel: smooth scroll-snap (native swipe on touch), arrow buttons
 * top-right next to the heading, optional two rows.
 */
export default function Slider({
  children,
  label,
  header,
  viewAll,
  rows = 1,
  itemClassName = "w-[78%] sm:w-[46%] lg:w-[calc((100%-4*1.25rem)/5)]",
}: {
  children: React.ReactNode[];
  label: string;
  header?: React.ReactNode;
  viewAll?: { href: string; label?: string };
  rows?: 1 | 2;
  itemClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  // Page dots: 0 until measured on the client, so SSR and hydration match.
  const [pages, setPages] = useState({ count: 0, current: 0 });

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    const count = Math.max(1, Math.ceil((el.scrollWidth - 8) / el.clientWidth));
    const max = el.scrollWidth - el.clientWidth;
    const current = max <= 0 ? 0 : Math.round((el.scrollLeft / max) * (count - 1));
    setPages((p) => (p.count === count && p.current === current ? p : { count, current }));
  }, []);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: pages.count > 1 ? (max * i) / (pages.count - 1) : 0, behavior: "smooth" });
  };

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const columns: React.ReactNode[][] = [];
  for (let i = 0; i < children.length; i += rows) columns.push(children.slice(i, i + rows));

  const arrowCls =
    "grid size-9 place-items-center rounded-full border border-line bg-white text-primary shadow-soft transition hover:border-primary hover:bg-primary hover:text-white disabled:pointer-events-none disabled:opacity-40";

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">{header}</div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => scroll(-1)} disabled={edges.start} aria-label="Previous" className={arrowCls}>
            <ChevronLeft className="size-4" />
          </button>
          <button type="button" onClick={() => scroll(1)} disabled={edges.end} aria-label="Next" className={arrowCls}>
            <ChevronRight className="size-4" />
          </button>
          {viewAll && (
            <Link href={viewAll.href} className="ml-2 hidden items-center gap-1 text-sm font-semibold text-gold-dark hover:text-primary sm:flex">
              {viewAll.label ?? "View All"} <ArrowRight className="size-4" aria-hidden />
            </Link>
          )}
        </div>
      </div>
      <div
        ref={ref}
        onScroll={update}
        className="no-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 pt-1 pb-6 sm:mx-0 sm:px-0"
      >
        {columns.map((col, i) => (
          <Reveal delay={Math.min(i, 5) * 70} key={i} className={cn("flex shrink-0 snap-start flex-col gap-5", itemClassName)}>
            {col}
          </Reveal>
        ))}
      </div>
      <div className="-mt-2 flex h-2 items-center justify-center gap-1.5">
        {pages.count > 1 &&
          Array.from({ length: pages.count }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to page ${i + 1} of ${pages.count}`}
              aria-current={i === pages.current}
              className={cn(
                "h-2 rounded-full transition-all duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]",
                i === pages.current ? "w-7 bg-primary" : "w-2 bg-primary/20 hover:bg-primary/40",
              )}
            />
          ))}
      </div>
    </div>
  );
}
