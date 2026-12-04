"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { universities } from "@/data/universities";
import { useWishlist } from "@/lib/wishlist";
import { UniversityCard } from "./cards";

export default function WishlistView() {
  const { list } = useWishlist();
  const saved = universities.filter((u) => list.includes(u.slug));
  if (!saved.length)
    return (
      <div className="card flex flex-col items-center p-10 text-center">
        <Heart className="size-10 text-muted" aria-hidden />
        <p className="mt-4 text-lg font-bold text-primary">No saved universities yet</p>
        <p className="mt-1 text-sm text-muted">Browse universities and tap the heart to save them here.</p>
        <Link href="/universities" className="btn-primary mt-6">Explore universities</Link>
      </div>
    );
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{saved.map((u) => <UniversityCard key={u.slug} u={u} />)}</div>
      {saved.length >= 2 && <Link href="/compare" className="btn-gold mt-8">Compare saved universities</Link>}
    </>
  );
}
