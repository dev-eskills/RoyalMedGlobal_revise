"use client";

import { Heart } from "lucide-react";
import { useWishlist } from "@/lib/wishlist";
import { cn } from "@/lib/format";

export default function WishlistButton({ slug, name, className }: { slug: string; name: string; className?: string }) {
  const { has, toggle } = useWishlist();
  const saved = has(slug);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        toggle(slug);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from wishlist` : `Save ${name} to wishlist`}
      className={cn(
        "grid size-8 place-items-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-110",
        saved ? "text-rose-500" : "text-primary/70",
        className,
      )}
    >
      <Heart className={cn("size-4 transition", saved && "fill-current")} aria-hidden />
    </button>
  );
}
