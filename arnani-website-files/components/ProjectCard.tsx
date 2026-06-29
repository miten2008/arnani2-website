import Image from "next/image";
import { Building2, CalendarDays, MapPin, UsersRound } from "lucide-react";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-arnani-gold/14 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-premium">
      <div className="relative aspect-[16/10] overflow-hidden bg-arnani-pearl">
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} project visual`}
            fill
            sizes={featured ? "(min-width: 1024px) 33vw, 100vw" : "(min-width: 1024px) 25vw, 100vw"}
            className="object-cover transition duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-ivory-radial">
            <Building2 className="h-12 w-12 text-arnani-gold/55" />
          </div>
        )}
        <div className="absolute left-4 top-4 rounded-md bg-white/86 px-3 py-2 text-sm font-semibold text-arnani-gold shadow-sm backdrop-blur-md">
          {project.year}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className="font-display text-2xl font-semibold text-arnani-charcoal">{project.name}</h3>
        <p className="mt-3 text-sm leading-6 text-arnani-slate">{project.description}</p>

        <div className="mt-5 grid gap-3 text-sm text-arnani-ink">
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 shrink-0 text-arnani-gold" />
            <span>{project.location}</span>
          </div>
          <div className="flex items-center gap-3">
            <UsersRound className="h-4 w-4 shrink-0 text-arnani-gold" />
            <span>{project.units}</span>
          </div>
          <div className="flex items-center gap-3">
            <CalendarDays className="h-4 w-4 shrink-0 text-arnani-gold" />
            <span>{project.type}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
