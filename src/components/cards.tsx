import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, Info, MapPin, Tag } from "lucide-react";
import type { University } from "@/data/universities";
import { startingFee } from "@/data/universities";
import { getCountry, countryPath, type Country } from "@/data/countries";
import type { Blog } from "@/data/blogs";
import { formatDate } from "@/data/blogs";
import { groupDigits } from "@/lib/format";
import { blurProps } from "@/data/image-credits";
import Flag from "./Flag";
import { PlaceholderArt } from "./ui";
import WishlistButton from "./WishlistButton";

export function UniversityCard({ u }: { u: University }) {
  const country = getCountry(u.country);
  const fee = startingFee(u);
  const img = u.images[0];
  return (
    <article className="group card card-hover relative flex h-full flex-col overflow-hidden">
      <Link href={`/universities/${u.slug}`} className="relative block aspect-[16/10] overflow-hidden" tabIndex={-1} aria-hidden>
        {img ? (
          <Image src={img.src} alt="" fill sizes="(min-width:1024px) 20vw, (min-width:640px) 45vw, 80vw" className="object-cover transition duration-700 group-hover:scale-110" {...blurProps(img.src)} />
        ) : (
          <PlaceholderArt colors={country?.gradient ?? ["#001DA5", "#0C1645"]} label={u.shortName} sub={u.city} />
        )}
        <span className="absolute bottom-2.5 left-2.5 flex items-center gap-1 rounded-full bg-primary/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
          <MapPin className="size-3" aria-hidden /> {country?.name}
        </span>
        {u.featured && (
          <span className="absolute top-2.5 left-2.5 rounded-full bg-gold px-2.5 py-1 text-[10px] font-bold tracking-wide text-primary uppercase">Featured</span>
        )}
      </Link>
      <WishlistButton slug={u.slug} name={u.name} className="absolute top-2.5 right-2.5" />
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[15px] leading-snug font-bold text-primary">
          <Link href={`/universities/${u.slug}`} className="hover:text-accent">{u.name}</Link>
        </h3>
        <div className="mt-auto pt-3">
          {fee !== null ? (
            <p className="text-sm">
              <strong className="font-bold text-primary">${groupDigits(fee)}</strong>
              <span className="text-xs text-muted"> / year</span>
            </p>
          ) : (
            <p className="flex items-center gap-1 text-xs font-semibold text-amber-700">
              <Info className="size-3.5" aria-hidden /> Fees to be confirmed
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export function CountryCard({ c, count }: { c: Country; count: number }) {
  return (
    <Link href={countryPath(c.slug)} className="group card card-hover flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        {c.image ? (
          <Image src={c.image} alt="" fill sizes="(min-width:1024px) 20vw, 80vw" className="object-cover transition duration-700 group-hover:scale-110" {...blurProps(c.image)} />
        ) : (
          <PlaceholderArt colors={c.gradient} label="" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/10 to-transparent" />
        <span className="absolute top-2.5 right-2.5 rounded-full bg-gold px-2.5 py-1 text-[10px] font-bold text-primary">
          {count}+ {count === 1 ? "University" : "Universities"}
        </span>
        <p className="absolute bottom-3 left-3 flex items-center gap-2 text-lg font-bold text-white">
          <Flag slug={c.slug} className="h-4 w-6 ring-white/40" /> {c.name}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs leading-relaxed text-muted">{c.tagline}</p>
        <span className="mt-auto flex items-center gap-1 pt-3 text-xs font-semibold text-gold-dark">
          Explore <ArrowRight className="size-3.5 transition group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function BlogCard({ b }: { b: Blog }) {
  return (
    <article className="group card card-hover flex h-full flex-col overflow-hidden">
      <Link href={`/blogs/${b.slug}`} className="relative block aspect-[16/9] overflow-hidden" tabIndex={-1} aria-hidden>
        <Image src={b.cover} alt="" fill sizes="(min-width:1024px) 25vw, 80vw" className="object-cover transition duration-700 group-hover:scale-110" {...blurProps(b.cover)} />
        <span className="absolute top-2.5 left-2.5 flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[10px] font-bold text-primary">
          <Tag className="size-3" aria-hidden /> {b.category}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[15px] leading-snug font-bold text-primary">
          <Link href={`/blogs/${b.slug}`} className="transition group-hover:text-gold-dark">{b.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">{b.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-4 text-[11px] text-muted">
          <span className="flex items-center gap-1"><Clock className="size-3.5" aria-hidden /> {b.readMinutes} min read</span>
          <span className="flex items-center gap-1"><CalendarDays className="size-3.5" aria-hidden /> {formatDate(b.date)}</span>
        </div>
      </div>
    </article>
  );
}
