import { ExternalLink, Mail, MapPin, PhoneCall } from "lucide-react";
import { ButtonLink } from "./ButtonLink";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const officeMapUrl = "https://maps.app.goo.gl/QyJZbvvbeFNCdBPcA";

const contactDetails = [
  {
    icon: PhoneCall,
    label: "Phone",
    value: "+91 95136 55255",
    href: "tel:+919513655255"
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@arnani.in",
    href: "mailto:info@arnani.in"
  },
  {
    icon: MapPin,
    label: "Office",
    value: "Arnani Pvt Ltd, 26 D, Atria Tata Aquila Heights, Jalahalli, Bangalore, Karnataka 560013",
    href: officeMapUrl
  }
];

export function Contact() {
  return (
    <section id="contact" className="bg-arnani-charcoal py-20 text-white sm:py-28">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Contact"
              title="Begin the conversation with ARNANI."
              description="Connect with the team for consultations, project details, availability, and investment conversations."
              tone="dark"
            />

            <div className="mt-10 grid gap-4">
              {contactDetails.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.label} delay={index * 70}>
                    <a
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="focus-ring flex gap-4 rounded-lg border border-white/12 bg-white/8 p-5 text-white backdrop-blur-md transition hover:bg-white/12"
                    >
                      <Icon className="mt-1 h-6 w-6 shrink-0 text-arnani-champagne" />
                      <span>
                        <span className="block text-sm font-semibold text-white/60">{item.label}</span>
                        <span className="mt-1 block font-display text-xl font-semibold">{item.value}</span>
                      </span>
                    </a>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="https://wa.me/919513655255?text=I%20am%20interested%20in%20ARNANI%20projects" icon="phone">
                WhatsApp
              </ButtonLink>
              <ButtonLink href={officeMapUrl} variant="light" icon="map" target="_blank">
                View Office Location
              </ButtonLink>
              <ButtonLink href="#lead" variant="light" icon="calendar">
                Book a Consultation
              </ButtonLink>
            </div>
          </div>

          <Reveal delay={150}>
            <a
              href={officeMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group block overflow-hidden rounded-lg border border-white/12 bg-white/8 shadow-premium backdrop-blur-md transition hover:border-arnani-champagne/55 hover:bg-white/12"
            >
              <div className="relative min-h-[420px] soft-grid">
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(185,133,36,0.2))]" />
                <div className="absolute left-[18%] top-[24%] h-px w-[64%] bg-white/20" />
                <div className="absolute left-[24%] top-[68%] h-px w-[54%] bg-white/20" />
                <div className="absolute left-[36%] top-[16%] h-[68%] w-px bg-white/20" />
                <div className="absolute left-[70%] top-[20%] h-[58%] w-px bg-white/20" />
                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-md bg-arnani-gold text-white shadow-gold transition group-hover:scale-105">
                    <MapPin className="h-8 w-8" />
                  </div>
                  <p className="font-display text-3xl font-semibold">Arnani Pvt Ltd</p>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-white/70">
                    26 D, Atria Tata Aquila Heights, Jalahalli, Bangalore, Karnataka 560013.
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 rounded-md border border-white/35 px-4 py-2 text-sm font-semibold text-white transition group-hover:border-arnani-champagne group-hover:bg-white/10">
                    Open in Google Maps
                    <ExternalLink className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
