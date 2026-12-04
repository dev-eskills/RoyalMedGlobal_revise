"use client";

import { useLayoutEffect, useState } from "react";

export type Rect = { x: number; y: number; w: number; h: number };

/**
 * Measures the selected tab ([aria-selected="true"]) inside a positioned tab list,
 * so a single indicator can slide between tabs. Returns null until measured, so the
 * server render and the first client render match (hydration-safe).
 */
export function useActiveRect(listRef: React.RefObject<HTMLElement | null>, activeKey: unknown) {
  const [rect, setRect] = useState<Rect | null>(null);
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = list.querySelector<HTMLElement>('[aria-selected="true"]');
      if (el) setRect({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, [listRef, activeKey]);
  return rect;
}
