import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-arnani-gold/12 bg-arnani-charcoal py-10 text-white">
      <div className="section-shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <Image
          src="/assets/arnani-logo-white.png"
          alt="ARNANI"
          width={220}
          height={60}
          className="h-10 w-auto"
        />
        <p className="max-w-xl text-sm leading-6 text-white/58">
          ARNANI builds landmark real-estate experiences with a premium, transparent, and customer-first development approach.
        </p>
      </div>
    </footer>
  );
}
