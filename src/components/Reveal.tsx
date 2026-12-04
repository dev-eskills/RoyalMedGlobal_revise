"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  /** Element or component to render (div, ul, li, article, dl, Link…). */
  as?: React.ElementType;
  /** Entrance style: slide up (default), slide from left, zoom, or rise (up + slight scale). */
  variant?: "up" | "left" | "zoom" | "rise";
  /** Stagger delay in ms. */
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  [prop: string]: unknown;
};

/**
 * Fades its content in when it scrolls into view.
 *
 * Hydration-safe: the server and the first client render are identical
 * (`data-reveal` without `data-shown`); `data-shown` is only added later from
 * React state, inside an IntersectionObserver callback. Nothing touches the DOM
 * directly. Without JavaScript a <noscript> rule in the root layout keeps
 * content visible, and prefers-reduced-motion disables the effect in CSS.
 */
export default function Reveal({ as: Tag = "div", variant = "up", delay = 0, style, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={variant}
      data-shown={shown ? "" : undefined}
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Tag>
  );
}
