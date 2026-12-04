"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/format";

export type GalleryImage = { src: string; alt: string };

export default function Gallery({ images, className }: { images: GalleryImage[]; className?: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, step]);

  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4", className)}>
        {images.map((img, i) => (
          <li key={img.src} className={cn(i === 0 && "col-span-2 row-span-2")}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              className="group relative block aspect-square w-full overflow-hidden rounded-2xl bg-surface"
              aria-label={`Open photo: ${img.alt}`}
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-primary/70 via-transparent to-transparent p-3 opacity-0 transition group-hover:opacity-100">
                <span className="flex w-full items-center justify-between text-left text-xs font-medium text-white">
                  {img.alt} <Expand className="size-4 shrink-0" aria-hidden />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {index !== null && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-primary/95 p-4" role="dialog" aria-modal="true" aria-label="Photo viewer">
          <button type="button" onClick={close} className="absolute top-4 right-4 rounded-full bg-white/10 p-3 text-white hover:bg-white/20" aria-label="Close">
            <X className="size-5" />
          </button>
          <button type="button" onClick={() => step(-1)} className="absolute left-2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-6" aria-label="Previous photo">
            <ChevronLeft className="size-6" />
          </button>
          <figure className="relative flex h-[80vh] w-full max-w-5xl flex-col">
            <div className="relative flex-1">
              <Image src={images[index].src} alt={images[index].alt} fill sizes="100vw" className="object-contain" />
            </div>
            <figcaption className="mt-3 text-center text-sm text-white/80">
              {images[index].alt} · {index + 1} / {images.length}
            </figcaption>
          </figure>
          <button type="button" onClick={() => step(1)} className="absolute right-2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-6" aria-label="Next photo">
            <ChevronRight className="size-6" />
          </button>
        </div>
      )}
    </>
  );
}
