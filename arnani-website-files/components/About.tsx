import Image from "next/image";
import { Award, Clock3, Handshake, ShieldCheck } from "lucide-react";
import { profileStats } from "@/data/projects";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const values = [
  {
    icon: ShieldCheck,
    title: "Trust-led delivery",
    text: "Transparent commitments, clear communication, and disciplined execution from enquiry to possession."
  },
  {
    icon: Award,
    title: "Luxury quality",
    text: "Material selection, amenities, planning, and finish quality guided by long-term value."
  },
  {
    icon: Clock3,
    title: "Timely possession",
    text: "A development culture that respects milestones and customer confidence."
  },
  {
    icon: Handshake,
    title: "Customer first",
    text: "Consultation-led support for families, businesses, and investment-focused buyers."
  }
];

export function About() {
  return (
    <section id="about" className="bg-arnani-ivory py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeader
              eyebrow="About ARNANI"
              title="A premium development company built around legacy, trust, and exacting quality."
              description="ARNANI brings a luxury, customer-first approach to real estate development. Every address is planned to feel timeless: refined in design, strong in construction, transparent in process, and dependable in delivery."
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {values.map((item, index) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={index * 80}>
                    <div className="h-full rounded-lg border border-arnani-gold/14 bg-white p-5 shadow-sm">
                      <Icon className="mb-4 h-6 w-6 text-arnani-gold" />
                      <h3 className="font-display text-xl font-semibold">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-arnani-slate">{item.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -left-4 -top-4 h-28 w-28 border-l border-t border-arnani-gold/45" />
              <div className="relative overflow-hidden rounded-lg shadow-premium">
                <Image
                  src="/assets/about-luxury.webp"
                  alt="Luxury development amenities and architecture"
                  width={1200}
                  height={900}
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-arnani-charcoal/86 to-transparent p-6 text-white">
                  <p className="max-w-lg text-sm leading-6 text-white/82">
                    A clean, modern real-estate experience for buyers who value design, discretion, and durable trust.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profileStats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 70}>
              <div className="rounded-lg border border-arnani-gold/14 bg-white px-5 py-6 shadow-sm">
                <p className="font-display text-4xl font-semibold gold-text">{stat.value}</p>
                <p className="mt-2 text-sm font-medium text-arnani-slate">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
