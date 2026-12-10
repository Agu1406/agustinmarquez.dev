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
  { label: "Contacto", href: "/contacto" },
] as const;

function IconMenu() {
  return (
    <svg
      className="s-header-menu-icon"
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function IconClose() {
  return (
    <svg
      className="s-header-menu-icon"
      width={22}
      height={22}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="square"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/**
 * Cabecera sticky oscura sobre sitio claro: marca + nav en texto.
 * Móvil: hamburguesa accesible; WhatsApp en sticky inferior.
 *
 * @author Agu1406
 * @since 28/03/2026
 * @version 1.0.0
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

  const menuLabel = open ? "Cerrar menú" : "Menú";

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
          <span className="s-header-brand-text">{SITE.domain}</span>
        </Link>

        <nav aria-label="Principal" className="s-header-desktop">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="s-nav-chip">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="s-header-actions flex items-center md:hidden">
          <button
            ref={buttonRef}
            type="button"
            className="s-header-menu"
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={menuLabel}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <IconClose /> : <IconMenu />}
            <span className="sr-only">{menuLabel}</span>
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
