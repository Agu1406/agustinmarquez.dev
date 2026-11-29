"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE } from "../lib/site";

const NAV = [
  { label: "Proyectos", href: "/#proyectos" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Clases", href: "/clases" },
  { label: "Contacto", href: "/#contacto" },
] as const;

/**
 * Cabecera sticky dark: marca + nav en texto. Móvil: WhatsApp + Menú.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="s-header">
      <div className="s-header-inner mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-6 py-3">
        <Link
          href="/"
          className="s-header-brand s-mono text-base font-bold tracking-tight"
        >
          <Image
            src="/favicon.svg"
            alt=""
            width={24}
            height={24}
            className="s-header-mark"
            unoptimized
          />
          {SITE.domain}
        </Link>

        <nav aria-label="Principal" className="s-header-desktop">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="s-nav-chip">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={SITE.whatsappUrl}
            className="s-btn text-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
            <span className="sr-only">
              {" "}
              ({SITE.phoneDisplay}, se abre en una pestaña nueva)
            </span>
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="s-header-menu"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-movil"
          aria-label="Principal móvil"
          className="s-header-panel flex flex-col gap-3 px-6 py-5 md:hidden"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="s-nav-chip w-fit text-lg"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
