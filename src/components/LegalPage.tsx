import { PageHero } from "./ui";

// TODO(client): all legal pages are DRAFTS. Have them reviewed by your lawyer before launch.
export const LEGAL_UPDATED = "3 December 2026";

export default function LegalPage({ title, crumb, children }: { title: string; crumb: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ name: crumb }]} eyebrow="Legal" title={title} text={`Last updated: ${LEGAL_UPDATED}`} />
      <section className="section">
        <div className="container-x max-w-3xl">
          <p className="mb-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Draft for review: this document is provided as a starting point and should be reviewed by a qualified lawyer before publication.
          </p>
          <div className="prose-rmg [&_a]:text-accent [&_a]:underline">{children}</div>
        </div>
      </section>
    </>
  );
}
