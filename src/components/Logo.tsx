import Image from "next/image";
import { site } from "@/data/site";
import { cn } from "@/lib/format";

/** Crown mark (public/logo.svg) + wordmark. `light` for dark backgrounds. */
export default function Logo({ light = false, compact = false, className }: { light?: boolean; compact?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <Image src={site.logo} alt="" width={74} height={38} priority className={cn("w-auto", compact ? "h-8" : "h-9 lg:h-11")} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-extrabold tracking-tight", compact ? "text-lg" : "text-lg lg:text-[22px]", light ? "text-white" : "text-primary")}>
          Royal Med <span className="text-gold-dark">Global</span>
        </span>
        <span className={cn("mt-1 text-[9px] font-semibold tracking-[0.2em] uppercase lg:text-[10px]", light ? "text-white/60" : "text-muted")}>
          MBBS Abroad Experts
        </span>
      </span>
    </span>
  );
}
