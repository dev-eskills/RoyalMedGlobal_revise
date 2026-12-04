import Image from "next/image";
import Link from "next/link";
import { photo } from "@/data/image-credits";
import { ArrowRight, Search } from "lucide-react";
import { pageMetadata } from "@/lib/seo";

export const metadata = { ...pageMetadata({ title: "Page not found", description: "The page you're looking for doesn't exist.", path: "/404" }), robots: { index: false } };

const popular = [
  ["MBBS in Uzbekistan", "/mbbs-in-uzbekistan"],
  ["All universities", "/universities"],
  ["NEET eligibility checker", "/tools/neet-eligibility"],
  ["Cost calculator", "/tools/cost-calculator"],
  ["Blogs", "/blogs"],
  ["Contact us", "/contact"],
];

const bg = photo("hospital-corridor");

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-28">
      <Image src={bg.src} alt="" aria-hidden fill priority sizes="100vw" placeholder="blur" blurDataURL={bg.blurDataURL} className="object-cover opacity-[0.12]" />
      <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-surface/80 to-surface" aria-hidden />
      <div className="container-x relative max-w-2xl text-center">
        <p className="text-[110px] leading-none font-extrabold tracking-tighter text-primary/10 sm:text-[160px]">404</p>
        <h1 className="-mt-6 text-3xl font-bold text-primary sm:text-4xl">This page took a different route</h1>
        <p className="mt-3 text-muted">The page you&apos;re looking for may have moved. Search for a university or try one of the links below.</p>
        <form action="/universities" className="mx-auto mt-8 flex max-w-md overflow-hidden rounded-full border border-line bg-white shadow-soft">
          <label htmlFor="nf-q" className="sr-only">Search universities</label>
          <input id="nf-q" name="q" placeholder="Search universities…" className="min-h-12 flex-1 bg-transparent px-5 text-sm focus:outline-none" />
          <button type="submit" className="flex items-center gap-2 bg-primary px-5 text-sm font-semibold text-white"><Search className="size-4" aria-hidden /> Search</button>
        </form>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {popular.map(([l, h]) => (
            <li key={h}>
              <Link href={h} className="card card-hover flex min-h-12 items-center justify-between px-5 py-3 text-sm font-semibold text-primary">
                {l} <ArrowRight className="size-4 text-gold-dark" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
