import { ArrowRight, CalendarCheck, FileText, MapPin, PhoneCall } from "lucide-react";

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "light";
  icon?: "arrow" | "calendar" | "file" | "map" | "phone";
  className?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  target?: React.HTMLAttributeAnchorTarget;
  rel?: string;
};

const icons = {
  arrow: ArrowRight,
  calendar: CalendarCheck,
  file: FileText,
  map: MapPin,
  phone: PhoneCall
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon = "arrow",
  className = "",
  onClick,
  target,
  rel
}: ButtonLinkProps) {
  const Icon = icons[icon];
  const styles = {
    primary:
      "bg-arnani-gold text-white shadow-gold hover:bg-arnani-goldDeep hover:shadow-premium",
    secondary:
      "border border-arnani-gold/35 bg-white/75 text-arnani-charcoal hover:border-arnani-gold hover:bg-white",
    light:
      "border border-white/55 bg-white/15 text-white backdrop-blur-md hover:bg-white/24"
  };

  return (
    <a
      href={href}
      onClick={onClick}
      target={target}
      rel={target === "_blank" ? rel ?? "noopener noreferrer" : rel}
      className={`focus-ring inline-flex min-h-12 items-center justify-center gap-3 rounded-md px-5 py-3 text-sm font-semibold transition duration-300 ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      <Icon aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}
