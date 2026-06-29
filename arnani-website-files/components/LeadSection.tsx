import { ClipboardCheck, PhoneForwarded } from "lucide-react";
import { LeadForm } from "./LeadForm";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function LeadSection() {
  return (
    <section id="lead" className="relative overflow-hidden bg-white py-20 sm:py-28">
      <div className="absolute inset-0 soft-grid opacity-40" />
      <div className="section-shell relative">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Register Interest"
              title="Share your requirement and receive curated project guidance."
              description="Whether you are exploring a luxury residence, a commercial address, or an investment-led real estate opportunity, ARNANI will respond with clarity and discretion."
            />

            <Reveal delay={100}>
              <div className="mt-10 grid gap-4">
                <div className="flex gap-4 rounded-lg border border-arnani-gold/14 bg-arnani-ivory p-5">
                  <ClipboardCheck className="mt-1 h-6 w-6 shrink-0 text-arnani-gold" />
                  <div>
                    <h3 className="font-display text-xl font-semibold">Verified enquiry flow</h3>
                    <p className="mt-2 text-sm leading-6 text-arnani-slate">
                      Your enquiry is reviewed with care before project details are shared.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 rounded-lg border border-arnani-gold/14 bg-arnani-ivory p-5">
                  <PhoneForwarded className="mt-1 h-6 w-6 shrink-0 text-arnani-gold" />
                  <div>
                    <h3 className="font-display text-xl font-semibold">Consultation-first response</h3>
                    <p className="mt-2 text-sm leading-6 text-arnani-slate">
                      A focused callback helps match your requirement with the right project and timeline.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div className="glass-panel rounded-lg p-5 sm:p-8">
              <LeadForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
