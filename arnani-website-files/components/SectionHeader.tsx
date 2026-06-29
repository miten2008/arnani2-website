import { Reveal } from "./Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light"
}: SectionHeaderProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  const lineAlignment = align === "center" ? "mx-auto" : "";
  const titleColor = tone === "dark" ? "text-white" : "text-arnani-charcoal";
  const descriptionColor = tone === "dark" ? "text-white/70" : "text-arnani-slate";

  return (
    <Reveal className={`max-w-3xl ${alignment}`}>
      <div className={`mb-4 h-px w-16 bg-arnani-gold ${lineAlignment}`} />
      <p className="mb-3 text-sm font-semibold text-arnani-gold">{eyebrow}</p>
      <h2 className={`font-display text-4xl font-semibold leading-tight sm:text-5xl ${titleColor}`}>
        {title}
      </h2>
      <p className={`mt-5 text-base leading-8 sm:text-lg ${descriptionColor}`}>
        {description}
      </p>
    </Reveal>
  );
}
