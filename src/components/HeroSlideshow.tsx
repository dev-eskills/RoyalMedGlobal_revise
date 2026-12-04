"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { blurProps } from "@/data/image-credits";
import { cn } from "@/lib/format";

export const SLIDE_MS = 6000;

/**
 * Ken Burns moves: each slide zooms between 1.0 and 1.12 and pans its own way.
 * Values are CSS transforms used by the `kenburns` keyframes in globals.css.
 */
const slides = [
  { src: "/images/photos/hero-graduates-caps.webp", alt: "Graduates throwing their caps in the air", from: "scale(1.02) translate3d(-2.5%, 0, 0)", to: "scale(1.12) translate3d(2.5%, 0, 0)", origin: "50% 40%" },
  { src: "/images/photos/lab-coats.webp", alt: "Students in lab coats working in a laboratory", from: "scale(1.04) translate3d(0, -3%, 0)", to: "scale(1.12) translate3d(0, 2.5%, 0)", origin: "50% 30%" },
  { src: "/images/photos/hero-doctor-stethoscope.webp", alt: "Smiling doctor with a stethoscope", from: "scale(1.12)", to: "scale(1)", origin: "60% 35%" },
  { src: "/images/photos/campus-walk.webp", alt: "Students walking past a university building", from: "scale(1.03) translate3d(2.5%, 0, 0)", to: "scale(1.12) translate3d(-2.5%, 0, 0)", origin: "50% 50%" },
  { src: "/images/photos/bitu-campus.webp", alt: "BITU campus, Bukhara", from: "scale(1) translate3d(-2%, -2%, 0)", to: "scale(1.12) translate3d(2%, 1.5%, 0)", origin: "30% 30%" },
  { src: "/images/photos/hero-graduates-celebrate.webp", alt: "Graduates celebrating with their caps", from: "scale(1.12) translate3d(0, 3%, 0)", to: "scale(1.02) translate3d(0, -2%, 0)", origin: "50% 60%" },
];

/**
 * Hero background slideshow: stacked layers, cross-fade + Ken Burns (transform and
 * opacity only). The active dot's fill animation drives the timer, so pausing the
 * animation (hover/focus on the search card, hidden tab) pauses the slideshow.
 * Reduced motion: no zoom/pan, a slow cross-fade on a JS timer.
 *
 * Hydration-safe: first render is slide 0 with run 0 on server and client; timers start in effects.
 */
export default function HeroSlideshow({ paused = false }: { paused?: boolean }) {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  // Run counter per activation, used as a key so each slide's Ken Burns restarts when it comes back.
  const [runs, setRuns] = useState<number[]>(() => slides.map(() => 0));
  // Slides whose <Image> is mounted: current and next are always loaded ahead of time.
  const [mounted, setMounted] = useState<Set<number>>(() => new Set([0, 1]));
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);

  const go = useCallback(
    (to: number) => {
      const n = (to + slides.length) % slides.length;
      if (n === index) return;
      setPrev(index);
      setIndex(n);
      setRuns((r) => r.map((v, i) => (i === n ? v + 1 : v)));
      setMounted((m) => new Set(m).add(n).add((n + 1) % slides.length));
    },
    [index],
  );
  const next = useCallback(() => go(index + 1), [go, index]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => setReduced(mq.matches);
    const onVis = () => setHidden(document.hidden);
    onMq();
    mq.addEventListener("change", onMq);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      mq.removeEventListener("change", onMq);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const stopped = paused || hidden;

  // Reduced motion: the CSS progress animation is disabled, so advance on a timer.
  useEffect(() => {
    if (!reduced || stopped) return;
    const id = window.setTimeout(next, SLIDE_MS + 2000);
    return () => window.clearTimeout(id);
  }, [reduced, stopped, next]);

  return (
    <>
      <div className="hero-parallax-bg absolute -inset-3 -z-20 overflow-hidden" aria-hidden>
        {slides.map((s, i) => {
          const active = i === index;
          const leaving = i === prev;
          return (
            <div
              key={s.src}
              className={cn(
                "hero-layer absolute inset-0",
                active ? "z-[2] opacity-100" : leaving ? "z-[1] opacity-0" : "z-0 opacity-0",
                active && runs[i] > 0 && "hero-in",
              )}
            >
              {mounted.has(i) && (
                <div
                  key={runs[i]}
                  className={cn("absolute inset-0", (active || leaving) && "hero-kb")}
                  style={
                    {
                      "--kb-from": s.from,
                      "--kb-to": s.to,
                      transformOrigin: s.origin,
                      transform: s.from,
                      animationPlayState: stopped ? "paused" : "running",
                    } as React.CSSProperties
                  }
                >
                  <Image
                    src={s.src}
                    alt=""
                    fill
                    priority={i === 0}
                    sizes="100vw"
                    className="object-cover"
                    {...blurProps(s.src)}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Prev / next: desktop, shown on hover */}
      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Previous background photo"
        className="absolute top-1/2 left-5 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover/hero:opacity-100 hover:bg-white/20 focus-visible:opacity-100 active:scale-95 xl:grid"
      >
        <ChevronLeft className="size-5" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Next background photo"
        className="absolute top-1/2 right-5 z-10 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white/10 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover/hero:opacity-100 hover:bg-white/20 focus-visible:opacity-100 active:scale-95 xl:grid"
      >
        <ChevronRight className="size-5" aria-hidden />
      </button>

      <p className="sr-only" aria-live="polite">
        Background photo {index + 1} of {slides.length}: {slides[index].alt}
      </p>

      {/* Progress dots: rendered by the parent at the bottom of the hero */}
      <Dots index={index} count={slides.length} stopped={stopped} reduced={reduced} onEnd={next} onPick={go} run={runs[index]} />
    </>
  );
}

function Dots({
  index,
  count,
  stopped,
  reduced,
  run,
  onEnd,
  onPick,
}: {
  index: number;
  count: number;
  stopped: boolean;
  reduced: boolean;
  run: number;
  onEnd: () => void;
  onPick: (i: number) => void;
}) {
  return (
    <div className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2 md:bottom-[72px]" role="group" aria-label="Choose background photo">
      {Array.from({ length: count }, (_, i) => {
        const active = i === index;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onPick(i)}
            aria-label={`Show background photo ${i + 1}`}
            aria-current={active}
            className={cn(
              "relative h-2 overflow-hidden rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)]",
              active ? "w-10 bg-white/30" : "w-2 bg-white/45 hover:bg-white/75",
            )}
          >
            {active && (
              <span
                key={`${i}-${run}`}
                className={cn("hero-progress absolute inset-0 origin-left rounded-full bg-white", reduced && "scale-x-100")}
                style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: stopped ? "paused" : "running" }}
                onAnimationEnd={reduced ? undefined : onEnd}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
