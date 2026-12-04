import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalendarDays, Clock, User } from "lucide-react";
import { blogs, formatDate, getBlog } from "@/data/blogs";
import { site } from "@/data/site";
import { Breadcrumbs } from "@/components/ui";
import { BlogCard } from "@/components/cards";
import LeadForm from "@/components/LeadForm";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const b = getBlog((await params).slug);
  if (!b) return {};
  const meta = pageMetadata({ title: b.title, description: b.excerpt, path: `/blogs/${b.slug}`, image: b.cover });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: b.date, authors: [b.author] } };
}

export default async function BlogPage({ params }: PageProps<"/blogs/[slug]">) {
  const b = getBlog((await params).slug);
  if (!b) notFound();
  const related = blogs.filter((x) => x.slug !== b.slug).slice(0, 3);

  return (
    <>
      <section className="bg-primary text-white">
        <div className="container-x max-w-4xl py-12 sm:py-16">
          <Breadcrumbs items={[{ name: "Blogs", href: "/blogs" }, { name: b.category }]} />
          <p className="mt-6 inline-block rounded-full bg-gold px-3 py-1 text-xs font-bold text-primary">{b.category}</p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-balance sm:text-5xl">{b.title}</h1>
          <p className="mt-4 text-white/75">{b.excerpt}</p>
          <div className="mt-6 flex flex-wrap gap-5 text-sm text-white/70">
            <span className="flex items-center gap-1.5"><User className="size-4" aria-hidden /> {b.author}</span>
            <span className="flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden /> {formatDate(b.date)}</span>
            <span className="flex items-center gap-1.5"><Clock className="size-4" aria-hidden /> {b.readMinutes} min read</span>
          </div>
        </div>
      </section>
      <div className="container-x grid max-w-6xl gap-10 py-12 lg:grid-cols-[1fr_320px]">
        <article className="min-w-0">
          <div className="relative mb-8 aspect-[16/8] overflow-hidden rounded-2xl">
            <Image src={b.cover} alt="" fill priority sizes="(min-width:1024px) 720px, 100vw" className="object-cover" />
          </div>
          <div className="prose-rmg">
            {b.sections.map((s, i) => (
              <section key={i}>
                {s.heading && <h2>{s.heading}</h2>}
                {s.paragraphs?.map((p) => <p key={p.slice(0, 32)}>{p}</p>)}
                {s.bullets && <ul>{s.bullets.map((x) => <li key={x}>{x}</li>)}</ul>}
              </section>
            ))}
          </div>
          <p className="mt-10 rounded-xl bg-surface p-4 text-xs text-muted">
            This article is general guidance, not legal advice. Regulations change; always check the latest NMC notifications. <Link href="/disclaimer" className="text-accent underline">Disclaimer</Link>
          </p>
        </article>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="card overflow-hidden">
            <div className="bg-primary p-5 text-white"><p className="font-bold">Have questions?</p><p className="text-sm text-white/70">Get free, honest advice.</p></div>
            <div className="p-5"><LeadForm source={`Blog: ${b.slug}`} variant="compact" /></div>
          </div>
        </aside>
      </div>
      <section className="section bg-surface">
        <div className="container-x">
          <h2 className="text-2xl font-bold text-primary">Keep reading</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <BlogCard key={r.slug} b={r} />)}</div>
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: b.title,
          description: b.excerpt,
          image: `${site.url}${b.cover}`,
          datePublished: b.date,
          dateModified: b.date,
          author: { "@type": "Organization", name: b.author },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}${site.logo}` } },
          mainEntityOfPage: `${site.url}/blogs/${b.slug}`,
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blogs", path: "/blogs" }, { name: b.title, path: `/blogs/${b.slug}` }])} />
    </>
  );
}
