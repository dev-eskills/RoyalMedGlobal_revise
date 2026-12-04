import Image from "next/image";
import LegalPage from "@/components/LegalPage";
import { photos, type Photo } from "@/data/image-credits";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Photo credits",
  description: "Sources, photographers and licences for the photos used on the Royal Med Global website.",
  path: "/credits",
});

const entries = (Object.entries(photos) as [string, Photo][]).sort((a, b) => a[1].alt.localeCompare(b[1].alt));

export default function CreditsPage() {
  return (
    <LegalPage title="Photo credits" crumb="Photo credits">
      <p>
        Campus photos of Bukhara Innovative Education and Medical University are the university&apos;s own. All other photos
        are stock or Wikimedia Commons images used under the licences below. City and country photos show the place, not a
        particular university campus, and stock photos do not depict our students.
      </p>
      <ul className="mt-8 grid list-none gap-4 space-y-0 pl-0 sm:grid-cols-2">
        {entries.map(([key, p]) => (
          <li key={key} className="card flex gap-4 overflow-hidden p-3">
            <span className="relative aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-lg bg-surface-2">
              <Image src={p.src} alt="" fill sizes="112px" placeholder="blur" blurDataURL={p.blurDataURL} className="object-cover" />
            </span>
            <span className="min-w-0 text-xs leading-relaxed text-muted">
              <span className="block text-sm font-semibold text-primary">{p.alt}</span>
              By{" "}
              {p.authorUrl ? (
                <a href={p.authorUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline">{p.author}</a>
              ) : (
                <span className="font-medium text-primary">{p.author}</span>
              )}
              {" · "}
              <a href={p.source} target="_blank" rel="noopener noreferrer" className="text-accent underline">Source</a>
              {" · "}
              <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-accent underline">{p.license}</a>
              {p.license.startsWith("CC BY") && <span className="block">Resized and compressed to WebP.</span>}
            </span>
          </li>
        ))}
      </ul>
    </LegalPage>
  );
}
