import Image from "next/image";
import { featuredProjects, legacyProjects } from "@/data/projects";
import { ButtonLink } from "./ButtonLink";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Projects() {
  return (
    <section id="projects" className="bg-white py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <SectionHeader
            eyebrow="ARNANI Project Timeline"
            title="A full project timeline built across landmark residential, commercial, industrial, and township addresses."
            description="ARNANI's visible project timeline now highlights 36 showcased projects from 2005 onward, alongside a development journey since 1983 and 9000+ homes delivered through the group."
          />

          <Reveal delay={120}>
            <div className="relative overflow-hidden rounded-lg bg-arnani-charcoal p-5 text-white shadow-premium">
              <Image
                src="/assets/legacy-township.webp"
                alt="Green City township visual from company profile"
                width={1400}
                height={900}
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["9000+", "homes delivered"],
                  ["2005+", "timeline shown from"],
                  ["36", "timeline projects showcased"],
                  ["1983", "legacy foundation"]
                ].map(([value, label]) => (
                  <div key={label} className="rounded-md border border-white/16 bg-white/12 p-4 backdrop-blur-md">
                    <p className="font-display text-3xl font-semibold text-arnani-champagne">{value}</p>
                    <p className="mt-1 text-sm text-white/78">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 3) * 80}>
              <ProjectCard project={project} featured />
            </Reveal>
          ))}
        </div>

        <div className="mt-16 rounded-lg border border-arnani-gold/14 bg-arnani-ivory p-5 sm:p-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-arnani-gold">ARNANI Completed Timeline</p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-arnani-charcoal">
                Previous completed projects
              </h3>
            </div>
            <ButtonLink href="#lead" variant="secondary" icon="arrow">
              Get Project Details
            </ButtonLink>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {legacyProjects.map((project, index) => (
              <Reveal key={project.id} delay={(index % 4) * 55}>
                <div className="grid gap-4 rounded-lg border border-arnani-gold/12 bg-white p-4 shadow-sm sm:grid-cols-[132px_1fr]">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-ivory-radial sm:aspect-auto">
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`${project.name} visual`}
                        fill
                        sizes="132px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="flex h-full min-h-24 items-center justify-center">
                        <span className="font-display text-4xl font-semibold text-arnani-gold/45">
                          {project.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-arnani-gold/10 px-2 py-1 text-xs font-semibold text-arnani-gold">
                        {project.year}
                      </span>
                      <span className="text-xs font-medium text-arnani-slate">{project.type}</span>
                    </div>
                    <h4 className="mt-2 font-display text-xl font-semibold text-arnani-charcoal">
                      {project.name}
                    </h4>
                    <p className="mt-2 text-sm leading-6 text-arnani-slate">{project.description}</p>
                    <p className="mt-3 text-sm font-medium text-arnani-ink">
                      {project.location} | {project.units}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
