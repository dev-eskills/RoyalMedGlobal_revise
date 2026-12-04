"use client";

import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/format";
import AvatarIllustration from "./AvatarIllustration";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = testimonials[active];

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % testimonials.length), 7000);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div className="mx-auto max-w-3xl text-center" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex items-center justify-center gap-4" role="tablist" aria-label="Choose a testimonial">
        {testimonials.map((x, i) => (
          <button
            key={x.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-label={x.name}
            onClick={() => setActive(i)}
            className={cn(
              "grid place-items-center overflow-hidden rounded-full transition-all duration-300",
              i === active ? "size-14 ring-2 ring-primary ring-offset-4" : "size-11 opacity-60 hover:opacity-100",
            )}
          >
            <AvatarIllustration variant={i} className="size-full" />
          </button>
        ))}
      </div>
      <figure key={t.name} className="relative mt-10 animate-fade-up px-6 sm:px-12">
        <Quote className="absolute top-0 left-0 size-8 rotate-180 fill-current text-primary/15" aria-hidden />
        <blockquote className="text-lg leading-relaxed text-primary sm:text-xl">{t.quote}</blockquote>
        <Quote className="absolute right-0 bottom-0 size-8 fill-current text-primary/15" aria-hidden />
        <figcaption className="mt-6">
          <p className="text-sm">
            <strong className="text-primary">{t.name},</strong> <span className="text-muted">{t.role}</span>
          </p>
          <p className="mt-1 text-xs text-muted">{t.university} · {t.city}</p>
          {t.sample && (
            <p className="mt-3 inline-block rounded-full bg-surface-2 px-3 py-1 text-[10px] font-bold tracking-wide text-muted uppercase">
              Sample review: to be replaced
            </p>
          )}
        </figcaption>
      </figure>
    </div>
  );
}
