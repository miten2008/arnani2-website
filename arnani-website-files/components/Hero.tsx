import Image from "next/image";
import { Building2, CheckCircle2, Crown, FileText } from "lucide-react";
import { ButtonLink } from "./ButtonLink";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[92svh] overflow-hidden bg-arnani-charcoal pt-20 text-white">
      <Image
        src="/assets/hero-residence.webp"
        alt="Luxury residential development by ARNANI"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-arnani-charcoal via-arnani-charcoal/78 to-arnani-charcoal/22" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,19,12,0.2),rgba(23,19,12,0.62))]" />

      <div className="section-shell relative z-10 grid min-h-[calc(92svh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
        <Reveal>
          <Image
            src="/assets/arnani-logo-white.png"
            alt="ARNANI"
            width={300}
            height={81}
            priority
            className="mb-12 h-14 w-auto sm:h-16"
          />
          <p className="mb-4 inline-flex items-center gap-2 rounded-md border border-white/24 bg-white/12 px-3 py-2 text-sm font-medium text-white/88 backdrop-blur-md">
            <Crown className="h-4 w-4 text-arnani-champagne" />
            Premium real estate and development
          </p>
          <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] text-balance sm:text-6xl lg:text-7xl">
            Building Landmarks. Creating Legacies.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
            A luxury real-estate brand shaped around trust, iconic design, timely delivery, and customer-first planning.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href="#lead" icon="arrow">
              Register Your Interest
            </ButtonLink>
            <ButtonLink href="#projects" variant="light" icon="file">
              Get Project Details
            </ButtonLink>
            <ButtonLink href="#contact" variant="light" icon="phone">
              Contact Us
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={140} className="lg:justify-self-end">
          <div className="glass-panel shine-overlay max-w-md rounded-lg p-6 text-arnani-charcoal sm:p-8">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-arnani-gold text-white">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-arnani-gold">Private interest desk</p>
                <h2 className="font-display text-2xl font-semibold">Priority callbacks for serious buyers</h2>
              </div>
            </div>

            <div className="grid gap-4">
              {[
                "Residential, commercial, and investment enquiries",
                "Project details shared with verified prospects",
                "Consultation-led guidance for premium decisions"
              ].map((item) => (
                <div key={item} className="flex gap-3 text-sm leading-6 text-arnani-slate">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-arnani-gold" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-md border border-arnani-gold/20 bg-arnani-ivory p-4">
              <div className="flex items-start gap-3">
                <FileText className="mt-1 h-5 w-5 text-arnani-gold" />
                <p className="text-sm leading-6 text-arnani-ink">
                  The ARNANI completed-project profile showcases a development legacy since 1983, 9000+ delivered homes, and landmark projects across Surat and Gujarat.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
