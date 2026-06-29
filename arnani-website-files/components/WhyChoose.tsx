import { BadgeCheck, Gem, Landmark, ShieldCheck, TimerReset, Waypoints } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

const reasons = [
  {
    icon: Gem,
    title: "Premium quality",
    text: "Thoughtful specifications, elegant finishes, and spaces that age with dignity."
  },
  {
    icon: ShieldCheck,
    title: "Transparent process",
    text: "Clear documentation, accountable conversations, and confidence at every step."
  },
  {
    icon: Landmark,
    title: "Iconic design",
    text: "Architecture and landscape planning shaped to create recognisable landmarks."
  },
  {
    icon: TimerReset,
    title: "On-time possession",
    text: "Development discipline focused on timely handover and buyer peace of mind."
  },
  {
    icon: BadgeCheck,
    title: "Strong customer trust",
    text: "A profile supported by completed projects, delivered homes, and long-term relationships."
  },
  {
    icon: Waypoints,
    title: "Luxury lifestyle planning",
    text: "Amenities, circulation, privacy, and community spaces designed around modern living."
  }
];

export function WhyChoose() {
  return (
    <section id="why" className="bg-arnani-ivory py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeader
          eyebrow="Why Choose ARNANI"
          title="A sharper, more refined way to develop and buy real estate."
          description="ARNANI is designed for discerning customers who want more than a property. The experience is quiet, transparent, and built around long-term pride of ownership."
          align="center"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <Reveal key={reason.title} delay={(index % 3) * 80}>
                <div className="h-full rounded-lg border border-arnani-gold/14 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-premium">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-arnani-gold/10 text-arnani-gold">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-arnani-charcoal">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-arnani-slate">{reason.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
