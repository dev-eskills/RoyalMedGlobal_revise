"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/format";

export type DropdownOption = {
  value: string;
  label: string;
  /** Leading visual: a flag, an icon chip… */
  icon?: React.ReactNode;
  /** One-line hint under the label */
  hint?: string;
  /** Right-aligned note, e.g. "3 universities" */
  meta?: string;
  /** Extra words matched by the search box */
  keywords?: string;
};

type Props = {
  options: DropdownOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Form field name: renders a hidden input so FormData picks the value up. */
  name?: string;
  id?: string;
  /** Field name, used for the accessible name and the mobile sheet title. */
  label: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Classes for the trigger button. Defaults to the site's .input look. */
  className?: string;
  /** Custom trigger content (the button itself is always rendered here). */
  renderTrigger?: (selected: DropdownOption | undefined, open: boolean) => React.ReactNode;
};

const ANIM_MS = 180;
const SHEET_QUERY = "(max-width: 639px)";

/**
 * Accessible custom select.
 *
 * - Desktop: a panel in a portal below the trigger (flips up when there is no room).
 * - Mobile (< 640px): a bottom sheet with 48px rows.
 * - Keyboard: arrows, Home/End, Enter, Escape, Tab, and type-ahead (or type-to-filter
 *   when `searchable`).
 *
 * Hydration-safe: the server and first client render only output the closed trigger
 * (and a hidden input); the portal is created after a user interaction.
 */
export default function Dropdown({
  options,
  value: controlled,
  defaultValue = "",
  onChange,
  name,
  id: idProp,
  label,
  searchable = false,
  searchPlaceholder = "Type to filter…",
  className,
  renderTrigger,
}: Props) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const listId = `${id}-list`;
  const optId = (i: number) => `${id}-opt-${i}`;

  const [uncontrolled, setUncontrolled] = useState(defaultValue);
  const value = controlled ?? uncontrolled;
  const selected = options.find((o) => o.value === value);

  const [mounted, setMounted] = useState(false); // panel is in the DOM
  const [visible, setVisible] = useState(false); // animated-in state
  const [sheet, setSheet] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState<{ top?: number; bottom?: number; left: number; width: number; maxHeight: number } | null>(null);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const typeahead = useRef({ text: "", at: 0 });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => `${o.label} ${o.keywords ?? ""}`.toLowerCase().includes(q));
  }, [options, query]);

  const open = mounted && visible;

  const openPanel = useCallback(
    (initialQuery = "") => {
      window.clearTimeout(closeTimer.current);
      setSheet(window.matchMedia(SHEET_QUERY).matches);
      setQuery(initialQuery);
      const list = initialQuery ? options.filter((o) => o.label.toLowerCase().includes(initialQuery.toLowerCase())) : options;
      setActive(Math.max(0, list.findIndex((o) => o.value === value)));
      setMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
    },
    [options, value],
  );

  const closePanel = useCallback((refocus = true) => {
    setVisible(false);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMounted(false), ANIM_MS);
    if (refocus) triggerRef.current?.focus({ preventScroll: true });
  }, []);

  const choose = useCallback(
    (opt: DropdownOption | undefined) => {
      if (!opt) return;
      if (controlled === undefined) setUncontrolled(opt.value);
      onChange?.(opt.value);
      closePanel();
    },
    [controlled, onChange, closePanel],
  );

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  // Position the desktop panel under the trigger, and keep it there.
  useLayoutEffect(() => {
    if (!mounted || sheet) return;
    const place = () => {
      const r = triggerRef.current?.getBoundingClientRect();
      if (!r) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const width = Math.min(Math.max(r.width, 280), vw - 16);
      const left = Math.min(Math.max(8, r.left), vw - width - 8);
      const below = vh - r.bottom - 12;
      const above = r.top - 12;
      if (below < 240 && above > below) setPos({ bottom: vh - r.top + 8, left, width, maxHeight: Math.min(380, above - 8) });
      else setPos({ top: r.bottom + 8, left, width, maxHeight: Math.min(380, below - 8) });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [mounted, sheet]);

  // Focus management once the panel is in the DOM.
  useEffect(() => {
    if (!mounted) return;
    if (searchable && !sheet) searchRef.current?.focus({ preventScroll: true });
    else listRef.current?.focus({ preventScroll: true });
  }, [mounted, searchable, sheet]);

  // Close on outside pointer.
  useEffect(() => {
    if (!mounted) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (triggerRef.current?.contains(t) || panelRef.current?.contains(t)) return;
      closePanel(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [mounted, closePanel]);

  // Lock page scroll behind the mobile sheet.
  useEffect(() => {
    if (!mounted || !sheet) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mounted, sheet]);

  // Keep the active option in view.
  useEffect(() => {
    if (!mounted) return;
    document.getElementById(optId(active))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, mounted]);

  function runTypeahead(key: string) {
    const now = Date.now();
    const t = typeahead.current;
    t.text = now - t.at > 600 ? key : t.text + key;
    t.at = now;
    const needle = t.text.toLowerCase();
    const start = t.text.length === 1 ? active + 1 : active;
    for (let k = 0; k < filtered.length; k++) {
      const i = (start + k) % filtered.length;
      if (filtered[i].label.toLowerCase().startsWith(needle)) {
        setActive(i);
        return;
      }
    }
  }

  function onPanelKey(e: React.KeyboardEvent) {
    const last = filtered.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((a) => (a >= last ? 0 : a + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActive((a) => (a <= 0 ? last : a - 1));
        break;
      case "Home":
        if (e.target === searchRef.current) return;
        e.preventDefault();
        setActive(0);
        break;
      case "End":
        if (e.target === searchRef.current) return;
        e.preventDefault();
        setActive(last);
        break;
      case "Enter":
      case " ":
        if (e.key === " " && e.target === searchRef.current) return;
        e.preventDefault();
        choose(filtered[active]);
        break;
      case "Escape":
        e.preventDefault();
        e.stopPropagation(); // don't also close a surrounding modal
        closePanel();
        break;
      case "Tab":
        closePanel(false);
        break;
      default:
        if (!searchable && e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey) runTypeahead(e.key);
    }
  }

  function onTriggerKey(e: React.KeyboardEvent) {
    if (mounted) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openPanel();
    } else if (e.key.length === 1 && e.key !== " " && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      if (searchable) openPanel(e.key);
      else {
        openPanel();
        typeahead.current = { text: "", at: 0 };
        // Jump after the panel opens.
        requestAnimationFrame(() => runTypeahead(e.key));
      }
    }
  }

  const list = (
    <ul
      ref={listRef}
      id={listId}
      role="listbox"
      tabIndex={-1}
      aria-label={label}
      aria-activedescendant={filtered.length ? optId(active) : undefined}
      className={cn("overflow-y-auto overscroll-contain p-1.5 outline-none", sheet && "flex-1 pb-[max(0.75rem,env(safe-area-inset-bottom))]")}
      style={!sheet && pos ? { maxHeight: pos.maxHeight - (searchable ? 60 : 0) } : undefined}
    >
      {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No matches for “{query}”</li>}
      {filtered.map((o, i) => {
        const isSel = o.value === value;
        const isActive = i === active;
        return (
          <li
            key={o.value || "__all"}
            id={optId(i)}
            role="option"
            aria-selected={isSel}
            onPointerMove={() => !isActive && setActive(i)}
            onClick={() => choose(o)}
            className={cn(
              "flex cursor-pointer items-center gap-3 rounded-[10px] px-3 transition-colors duration-150",
              sheet ? "min-h-12 py-2" : "py-2.5",
              isActive ? "bg-accent/[0.06]" : "bg-transparent",
            )}
          >
            {o.icon}
            <span className="min-w-0 flex-1">
              <span className={cn("block truncate text-sm text-primary", isSel ? "font-bold" : "font-medium")}>{o.label}</span>
              {o.hint && <span className="block truncate text-xs text-muted">{o.hint}</span>}
            </span>
            {o.meta && <span className="shrink-0 text-xs text-muted">{o.meta}</span>}
            <Check className={cn("size-4 shrink-0 text-accent", isSel ? "opacity-100" : "opacity-0")} aria-hidden />
          </li>
        );
      })}
    </ul>
  );

  const search = searchable && (
    <div className="border-b border-line p-2">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted" aria-hidden />
        <input
          ref={searchRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          placeholder={searchPlaceholder}
          aria-label={`Filter ${label.toLowerCase()}`}
          aria-controls={listId}
          aria-activedescendant={filtered.length ? optId(active) : undefined}
          autoComplete="off"
          className="h-10 w-full rounded-lg bg-surface-2 pr-3 pl-9 text-sm text-primary placeholder:text-muted focus:ring-2 focus:ring-accent/20 focus:outline-none"
        />
      </div>
    </div>
  );

  const portal =
    mounted &&
    createPortal(
      sheet ? (
        <div className="fixed inset-0 z-[1000]" onKeyDown={onPanelKey} data-dropdown-panel="">
          <div
            aria-hidden
            onClick={() => closePanel(false)}
            className={cn("absolute inset-0 bg-primary/50 transition-opacity duration-200", visible ? "opacity-100" : "opacity-0")}
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            className={cn(
              "absolute inset-x-0 bottom-0 flex max-h-[80vh] flex-col rounded-t-[20px] bg-white shadow-[0_-12px_40px_-12px_rgb(12_22_69/0.35)] transition-transform duration-200 ease-out",
              visible ? "translate-y-0" : "translate-y-full",
            )}
          >
            <div className="mx-auto mt-2.5 h-1 w-10 rounded-full bg-line" aria-hidden />
            <div className="flex items-center justify-between px-4 pt-2 pb-1">
              <p className="text-base font-bold text-primary">{label}</p>
              <button type="button" onClick={() => closePanel()} aria-label="Close" className="-mr-2 grid size-12 place-items-center rounded-full text-muted hover:bg-surface-2">
                <X className="size-5" aria-hidden />
              </button>
            </div>
            {search}
            {list}
          </div>
        </div>
      ) : (
        <div
          ref={panelRef}
          data-dropdown-panel=""
          onKeyDown={onPanelKey}
          style={pos ? { top: pos.top, bottom: pos.bottom, left: pos.left, width: pos.width } : { top: -9999, left: 0, width: 280 }}
          className={cn(
            "fixed z-[1000] flex flex-col overflow-hidden rounded-[13px] bg-white shadow-[0_16px_40px_-12px_rgb(12_22_69/0.28),0_2px_6px_rgb(12_22_69/0.06)] ring-1 ring-line transition duration-[180ms] ease-out",
            pos?.bottom !== undefined ? "origin-bottom" : "origin-top",
            visible ? "scale-100 opacity-100" : "scale-95 opacity-0",
          )}
        >
          {search}
          {list}
        </div>
      ),
      document.body,
    );

  return (
    <>
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={mounted ? listId : undefined}
        aria-label={`${label}: ${selected?.label ?? "none"}`}
        onClick={() => (mounted ? closePanel(false) : openPanel())}
        onKeyDown={onTriggerKey}
        className={className ?? "input flex items-center gap-2.5 text-left"}
      >
        {renderTrigger ? (
          renderTrigger(selected, open)
        ) : (
          <>
            {selected?.icon}
            <span className="min-w-0 flex-1 truncate">{selected?.label ?? ""}</span>
            <ChevronDown className={cn("size-4 shrink-0 text-muted transition-transform duration-200", open && "rotate-180")} aria-hidden />
          </>
        )}
      </button>
      {name !== undefined && <input type="hidden" name={name} value={value} />}
      {portal}
    </>
  );
}
