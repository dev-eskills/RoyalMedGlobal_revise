import Image from "next/image";
import { CheckCircle2, Phone } from "lucide-react";
import { photo } from "@/data/image-credits";
import { site } from "@/data/site";
import LeadForm from "./LeadForm";
import Reveal from "./Reveal";

const bg = photo("graduates");

export default function CtaBand({
  title = "Your MBBS journey starts with one honest conversation",
  text = "Talk to a Royal Med Global counsellor for free. We'll review your NEET score and budget, and share a clear plan with real costs, no pressure and no obligation.",
  source = "CTA band",
  defaultCountry,
}: {
  title?: string;
  text?: string;
  source?: string;
  defaultCountry?: string;
}) {
  return (
    <section className="section" id="enquire">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-[#0A1F7A] to-accent p-6 text-white sm:p-10 lg:p-14">
          <Image
            src={bg.src}
            alt=""
            aria-hidden
            fill
            sizes="(min-width:1320px) 1320px, 100vw"
            placeholder="blur"
            blurDataURL={bg.blurDataURL}
            className="object-cover opacity-[0.14] mix-blend-luminosity"
          />
          <div className="absolute -top-24 -left-24 size-72 rounded-full bg-white/5" aria-hidden />
          <div className="absolute -right-20 -bottom-28 size-96 rounded-full bg-gold/10 blur-2xl" aria-hidden />
          <div className="relative grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest text-gold uppercase">Free counselling</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
              <p className="mt-4 text-white/80">{text}</p>
              <ul className="mt-6 space-y-2.5 text-sm">
                {["NMC-compliant universities only", "Written six-year cost sheet", "Admission, visa & travel handled end to end", "Support after landing, for the whole course"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <CheckCircle2 className="size-5 shrink-0 text-gold" aria-hidden /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {site.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="btn-ghost-light">
                    <Phone className="size-4" aria-hidden /> {p.label}
                  </a>
                ))}
              </div>
            </Reveal>
            <Reveal delay={120} className="rounded-3xl bg-white p-6 text-primary shadow-lift sm:p-8">
              <h3 className="text-xl font-semibold">Request a call back</h3>
              <p className="mt-1 mb-5 text-sm text-muted">We usually respond within a few working hours.</p>
              <LeadForm source={source} defaultCountry={defaultCountry} />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
