"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { ButtonLink } from "./ButtonLink";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Why ARNANI", href: "#why" },
  { label: "Contact", href: "#contact" }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
        scrolled ? "bg-white/88 shadow-sm backdrop-blur-xl" : "bg-white/10 backdrop-blur-md"
      }`}
    >
      <div className="section-shell flex h-20 items-center justify-between">
        <a href="#home" className="focus-ring rounded-md" aria-label="ARNANI home">
          <Image
            src="/assets/arnani-logo-gold.png"
            alt="ARNANI"
            width={210}
            height={57}
            priority
            className="h-10 w-auto"
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-arnani-ink transition hover:text-arnani-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="#lead" icon="calendar">
            Book a Consultation
          </ButtonLink>
        </div>

        <button
          type="button"
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-arnani-gold/25 bg-white/70 text-arnani-charcoal lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-arnani-gold/10 bg-white/95 px-5 pb-6 pt-2 shadow-premium backdrop-blur-xl lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-3 text-base font-medium text-arnani-ink hover:bg-arnani-pearl"
              >
                {item.label}
              </a>
            ))}
            <ButtonLink href="#lead" icon="calendar" className="mt-3 w-full" onClick={() => setOpen(false)}>
              Register Your Interest
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
