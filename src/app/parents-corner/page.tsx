import { HeartHandshake, Landmark, PhoneCall, ShieldCheck } from "lucide-react";
import { parentFaqs } from "@/data/faqs";
import { FaqList, PageHero, SectionHeading } from "@/components/ui";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { faqJsonLd, pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";

export const metadata = pageMetadata({
  title: "Parents' Corner: Safety, Fees & Support for MBBS Abroad",
  description: "Answers for parents on safety, safe fee payment, food, communication and support when your child studies MBBS abroad.",
  path: "/parents-corner",
});

const points = [
  { Icon: ShieldCheck, t: "Verified universities", d: "We share licences, WDOMS listing and NMC-compliance proof before admission." },
  { Icon: Landmark, t: "Safe payments", d: "Tuition goes directly to the university's official bank account against an invoice." },
  { Icon: HeartHandshake, t: "On-ground care", d: "Airport pickup, hostel check-in and a local contact for emergencies." },
  { Icon: PhoneCall, t: "Regular updates", d: "We stay in touch with students and keep parents informed." },
];

export default function ParentsCornerPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Parents' Corner" }]} eyebrow="For parents" title="Your child's safety and future, explained" text="The questions parents ask us most, answered honestly." image="/images/photos/parents.webp" />
      <section className="section bg-surface">
        <div className="container-x grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ Icon, t, d }, i) => (
            <Reveal delay={i * 70} key={t} className="card card-hover p-6">
              <span className="grid size-12 place-items-center rounded-xl bg-gold/15 text-gold-dark"><Icon className="size-6" aria-hidden /></span>
              <h2 className="mt-4 font-bold text-primary">{t}</h2>
              <p className="mt-1 text-sm text-muted">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="Parents ask" title={<>Common <em>questions</em></>} text="Book a dedicated parents' session with our counsellors anytime." />
          <FaqList faqs={parentFaqs} />
        </div>
      </section>
      <CtaBand source="Parents corner" title="Book a parents' counselling session" />
      <JsonLd data={faqJsonLd(parentFaqs)} />
    </>
  );
}
