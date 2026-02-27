"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";

const links = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/70 backdrop-blur dark:border-white/15 dark:bg-black/40">
      <div className="container">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="#" className="flex items-center gap-3" onClick={close}>
            <Image
              src="/logo.svg"
              alt="Ayushmann Events & FX"
              width={36}
              height={36}
            />
            <div className="leading-tight">
              <p className="text-sm font-semibold">Ayushmann Events &amp; FX</p>
              <p className="text-xs text-black/60 dark:text-white/60">
                Wedding &amp; Event Planner
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-black/70 hover:text-black dark:text-white/70 dark:hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2">
              <ButtonLink
                href="https://wa.me/919644321821"
                external
                className="hidden sm:inline-flex"
                size="sm"
              >
                WhatsApp
              </ButtonLink>
              <ButtonLink href="#contact" variant="secondary" size="sm">
                Get Quote
              </ButtonLink>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-white/80 text-black/80 shadow-sm transition hover:bg-white md:hidden dark:border-white/25 dark:bg-black/40 dark:text-white/80 dark:hover:bg-black"
              aria-label={open ? "Close navigation" : "Open navigation"}
              onClick={toggle}
            >
              {open ? (
                <span className="text-xl leading-none">×</span>
              ) : (
                <span className="text-xl leading-none">☰</span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open ? (
          <nav className="mt-2 flex flex-col gap-1 pb-3 md:hidden">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className="rounded-full px-4 py-2 text-sm text-black/80 hover:bg-black/5 dark:text-white/80 dark:hover:bg-white/10"
              >
                {l.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <ButtonLink href="#contact" variant="secondary" size="sm">
                Get Quote
              </ButtonLink>
              <ButtonLink href="https://wa.me/919644321821" external size="sm">
                WhatsApp
              </ButtonLink>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}

