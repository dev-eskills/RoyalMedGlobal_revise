import { cn } from "@/lib/format";

const palettes = [
  { bg: "#e8ecfb", skin: "#f2c7a5", hair: "#2b2140", top: "#001da5" },
  { bg: "#fdf3d8", skin: "#d9a27c", hair: "#1c1a2e", top: "#0c1645" },
  { bg: "#e6f6f1", skin: "#c68b63", hair: "#3a2a1f", top: "#1f7a5c" },
  { bg: "#fbe8ee", skin: "#eab896", hair: "#4a2c2a", top: "#a33a5b" },
  { bg: "#efe9fb", skin: "#b67c58", hair: "#14121f", top: "#5b3fb0" },
];

/**
 * Neutral illustrated avatar (not a photo of a real person). `variant` picks a
 * palette and hairstyle so neighbouring avatars look different.
 */
export default function AvatarIllustration({ variant = 0, className }: { variant?: number; className?: string }) {
  const p = palettes[variant % palettes.length];
  const longHair = variant % 2 === 1;
  return (
    <svg viewBox="0 0 64 64" className={cn("rounded-full", className)} aria-hidden>
      <rect width="64" height="64" fill={p.bg} />
      {longHair && <path d="M18 30c0-10 6-17 14-17s14 7 14 17v14H18Z" fill={p.hair} />}
      <path d="M12 64c1-11 9-17 20-17s19 6 20 17Z" fill={p.top} />
      <rect x="28" y="38" width="8" height="10" rx="3" fill={p.skin} />
      <ellipse cx="32" cy="29" rx="10.5" ry="12" fill={p.skin} />
      {longHair ? (
        <path d="M21.5 27c1-7.5 5.5-11.5 10.5-11.5S41.5 19.5 42.5 27c-4-1-8-3.5-10.5-7-2.5 3.5-6.5 6-10.5 7Z" fill={p.hair} />
      ) : (
        <path d="M21.6 28c-.8-9 4.4-13.5 10.4-13.5s11.2 4.5 10.4 13.5c-1.6-3.6-4.4-6.2-10.4-6.2S23.2 24.4 21.6 28Z" fill={p.hair} />
      )}
      <circle cx="28" cy="30" r="1.1" fill="#1c1a2e" />
      <circle cx="36" cy="30" r="1.1" fill="#1c1a2e" />
      <path d="M29 35c1.8 1.4 4.2 1.4 6 0" stroke="#1c1a2e" strokeWidth="1.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}
