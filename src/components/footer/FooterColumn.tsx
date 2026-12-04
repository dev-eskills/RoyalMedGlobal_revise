"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/format";

/**
 * Footer link column. Under md it is an accordion (closed by default); from md up
 * the list is always shown and the heading is plain text. Server and first client
 * render match (closed), so this is hydration-safe.
 */
export default function FooterColumn({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={cn("border-b border-white/10 md:border-0", className)}>
      <h3 className="text-sm font-semibold text-white">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-12 w-full items-center justify-between gap-3 text-left md:pointer-events-none md:min-h-0 md:cursor-default"
        >
          <span className="flex items-center gap-2">
            <span className="h-3.5 w-[3px] rounded-full bg-gold" aria-hidden />
            {title}
          </span>
          <ChevronDown className={cn("size-4 text-white/60 transition-transform duration-300 md:hidden", open && "rotate-180")} aria-hidden />
        </button>
      </h3>
      <div id={id} className={cn("pb-5 md:block md:pb-0", open ? "block" : "hidden")}>
        {children}
      </div>
    </div>
  );
}
