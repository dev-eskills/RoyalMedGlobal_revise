import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { services, journeySteps } from "@/data/services";
import { PageHero, SectionHeading } from "@/components/ui";
import { serviceIcons } from "@/components/serviceIcons";
import CtaBand from "@/components/CtaBand";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";

export const metadata = pageMetadata({
  title: "Our Services: MBBS Abroad Admission Support",
  description: "Counselling, university shortlisting, admission and documents, visa and travel, pre-departure briefing and post-landing support for MBBS abroad.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Services" }]} eyebrow="What we do" title="End-to-end support for your MBBS abroad journey" text="One accountable team from your first counselling call until graduation." image="/images/photos/counselling.webp" />
      <section className="section bg-surface">
        <div className="container-x space-y-6">
          {services.map((s, i) => {
            const Icon = serviceIcons[s.icon];
            return (
              <Reveal as="article" key={s.slug} id={s.slug} className="card grid overflow-hidden md:grid-cols-[0.8fr_1.2fr]">
                <div className={`relative min-h-56 ${i % 2 ? "md:order-2" : ""}`}>
                  <Image src={s.image} alt="" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6 sm:p-10">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-gold/15 text-gold-dark"><Icon className="size-5" aria-hidden /></span>
                    <span className="eyebrow">Step {i + 1} of {services.length}</span>
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-primary">{s.title}</h2>
                  <p className="mt-3 text-muted">{s.description}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-2.5 text-sm text-primary"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold-dark" aria-hidden /> {b}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="section">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="How it works" title={<>Six clear <em>steps</em></>} />
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {journeySteps.map((s, i) => (
              <Reveal as="li" key={s.title} className="card p-6">
                <span className="text-sm font-extrabold text-gold-dark">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-1 font-bold text-primary">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand source="Services page" />
    </>
  );
}
