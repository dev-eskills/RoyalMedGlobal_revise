import { cn } from "@/lib/format";

/**
 * Small simplified SVG flags. Emoji flags don't render on Windows (they show as
 * two letters), so the dropdowns use these instead.
 */
const flags: Record<string, React.ReactNode> = {
  uzbekistan: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect width="30" height="6.4" fill="#0099b5" />
      <rect y="13.6" width="30" height="6.4" fill="#1eb53a" />
      <rect y="6.4" width="30" height="0.5" fill="#ce1126" />
      <rect y="13.1" width="30" height="0.5" fill="#ce1126" />
      <circle cx="5" cy="3.2" r="2" fill="#fff" />
      <circle cx="5.8" cy="3.2" r="1.7" fill="#0099b5" />
    </>
  ),
  russia: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect y="6.67" width="30" height="6.67" fill="#0039a6" />
      <rect y="13.33" width="30" height="6.67" fill="#d52b1e" />
    </>
  ),
  georgia: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <rect x="13" width="4" height="20" fill="#e8112d" />
      <rect y="8" width="30" height="4" fill="#e8112d" />
      {[
        [6.5, 4],
        [23.5, 4],
        [6.5, 16],
        [23.5, 16],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`} fill="#e8112d">
          <rect x={x - 0.6} y={y - 2} width="1.2" height="4" />
          <rect x={x - 2} y={y - 0.6} width="4" height="1.2" />
        </g>
      ))}
    </>
  ),
  kazakhstan: (
    <>
      <rect width="30" height="20" fill="#00afca" />
      <circle cx="15" cy="9" r="3.6" fill="#fec50c" />
      <path d="M9.5 14.2q5.5 2.6 11 0" stroke="#fec50c" strokeWidth="1.1" fill="none" />
      <rect x="2" y="1.5" width="1.3" height="17" fill="#fec50c" opacity="0.9" />
    </>
  ),
  kyrgyzstan: (
    <>
      <rect width="30" height="20" fill="#e8112d" />
      <circle cx="15" cy="10" r="5.6" fill="#ffef00" />
      <circle cx="15" cy="10" r="3.2" fill="#e8112d" />
      <circle cx="15" cy="10" r="2.4" fill="#ffef00" />
    </>
  ),
  nepal: (
    <>
      <rect width="30" height="20" fill="#fff" />
      <path d="M8 1.2 23 10.6H12.6L23 18.8H8Z" fill="#dc143c" stroke="#003893" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="11.6" cy="8" r="1.4" fill="#fff" />
      <circle cx="11.6" cy="15.3" r="1.7" fill="#fff" />
    </>
  ),
  bangladesh: (
    <>
      <rect width="30" height="20" fill="#006a4e" />
      <circle cx="13.5" cy="10" r="6" fill="#f42a41" />
    </>
  ),
};

export default function Flag({ slug, className }: { slug: string; className?: string }) {
  const art = flags[slug];
  if (!art) return null;
  return (
    <svg viewBox="0 0 30 20" aria-hidden className={cn("h-4 w-6 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10", className)}>
      {art}
    </svg>
  );
}
