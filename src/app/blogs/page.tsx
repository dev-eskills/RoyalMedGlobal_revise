import { blogs } from "@/data/blogs";
import { PageHero } from "@/components/ui";
import { BlogCard } from "@/components/cards";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";

export const metadata = pageMetadata({
  title: "Blog: MBBS Abroad Guides & Updates",
  description: "Guides on NMC rules, MBBS in Uzbekistan, documents, FMGE vs NExT, budgeting and student life abroad.",
  path: "/blogs",
});

export default function BlogsPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Blogs" }]} eyebrow="Latest insights" title="Curated reading for future doctors" text="Plain-language guides to help students and parents decide with confidence." image="/images/library-1.jpg" />
      <section className="section bg-surface">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {blogs.map((b, i) => (
            <Reveal delay={(i % 4) * 70} key={b.slug}><BlogCard b={b} /></Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
