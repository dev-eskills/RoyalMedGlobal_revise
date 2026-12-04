import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, site, whatsappLink } from "@/data/site";
import { PageHero } from "@/components/ui";
import LeadForm from "@/components/LeadForm";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { pageMetadata } from "@/lib/seo";
import Reveal from "@/components/Reveal";

export const metadata = pageMetadata({
  title: "Contact Royal Med Global, Indore",
  description: `Visit or call Royal Med Global in Indore for free MBBS abroad counselling. ${fullAddress}.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[{ name: "Contact" }]} eyebrow="Contact us" title="Let's talk about your MBBS plans" text="Call, WhatsApp, email or visit our Indore office. The first counselling session is free." image="/images/photos/consultation.webp" />
      <section className="section bg-surface">
        <div className="container-x grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {[
              { Icon: MapPin, t: "Office", body: <span>{fullAddress}</span> },
              { Icon: Phone, t: "Call", body: <span className="flex flex-col">{site.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="py-1 hover:text-accent">{p.label}</a>)}</span> },
              { Icon: Mail, t: "Email", body: <a href={`mailto:${site.email}`} className="break-all hover:text-accent">{site.email}</a> },
              { Icon: Clock, t: "Hours", body: <span>{site.hours}</span> },
            ].map(({ Icon, t, body }) => (
              <Reveal key={t} className="card flex gap-4 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gold/15 text-gold-dark"><Icon className="size-5" aria-hidden /></span>
                <div className="text-sm text-muted"><p className="mb-1 font-bold text-primary">{t}</p>{body}</div>
              </Reveal>
            ))}
            <a href={whatsappLink("Hi Royal Med Global, I'd like free counselling for MBBS abroad.")} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-wa px-5 font-semibold text-white transition hover:brightness-95">
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </a>
          </div>
          <div className="card p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-primary">Send us your details</h2>
            <p className="mt-1 mb-6 text-sm text-muted">We usually respond within a few working hours.</p>
            <LeadForm source="Contact page" />
          </div>
        </div>
        <div className="container-x mt-10">
          <div className="overflow-hidden rounded-2xl border border-line shadow-soft">
            <iframe
              title="Royal Med Global office location on Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
              className="h-[380px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
