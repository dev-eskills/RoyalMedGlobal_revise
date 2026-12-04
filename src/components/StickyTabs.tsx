"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/format";

/** Sticky in-page section navigation with scroll-spy. */
export default function StickyTabs({ tabs }: { tabs: { id: string; label: string }[] }) {
  const [active, setActive] = useState(tabs[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-120px 0px -60% 0px" },
    );
    tabs.forEach((t) => {
      const el = document.getElementById(t.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [tabs]);

  return (
    <nav aria-label="On this page" className="sticky top-16 z-30 border-b border-primary/5 bg-white/95 backdrop-blur lg:top-20">
      <div className="container-x">
        <ul className="no-scrollbar -mb-px flex gap-1 overflow-x-auto">
          {tabs.map((t) => (
            <li key={t.id}>
              <a
                href={`#${t.id}`}
                className={cn(
                  "block border-b-2 px-3 py-4 text-sm font-semibold whitespace-nowrap transition",
                  active === t.id ? "border-accent text-accent" : "border-transparent text-muted hover:text-primary",
                )}
              >
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
