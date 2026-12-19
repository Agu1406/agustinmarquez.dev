"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { pathReserva } from "../lib/clases";
import { SITE } from "../lib/site";

/** Iconos SVG propios 32 px (estándar Cerrajería/Getafe; no Lucide). */
function IconCalendar() {
  return (
    <svg
      className="s-sticky-cta-icon"
      width={32}
      height={32}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208Z" />
    </svg>
  );
}

function IconDoc() {
  return (
    <svg
      className="s-sticky-cta-icon"
      width={32}
      height={32}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-40-64a8,8,0,0,1-8,8H104a8,8,0,0,1,0-16h48A8,8,0,0,1,160,152Zm0,32a8,8,0,0,1-8,8H104a8,8,0,0,1,0-16h48A8,8,0,0,1,160,184Z" />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg
      className="s-sticky-cta-icon"
      width={32}
      height={32}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" />
    </svg>
  );
}

/**
 * Barra inferior móvil: Briefing | WhatsApp fuera de /clases;
 * Reservar | WhatsApp en /clases.
 * Medidas estándar Cerrajería/Getafe (5.5 rem, icono 32, label 16/700).
 *
 * @author Agu1406
 * @since 29/11/2026
 * @version 1.1.0
 */
export function StickyCta() {
  const pathname = usePathname();
  const enClases = pathname === "/clases" || pathname.startsWith("/clases/");

  return (
    <div
      className="s-sticky-cta"
      role="navigation"
      aria-label="Acciones rápidas"
    >
      {enClases ? (
        <a href={pathReserva()} className="s-sticky-cta-btn">
          <IconCalendar />
          <span>Reservar</span>
          <span className="sr-only"> clase en esta web</span>
        </a>
      ) : (
        <Link href="/briefing" className="s-sticky-cta-btn">
          <IconDoc />
          <span>Briefing</span>
          <span className="sr-only"> de encargo</span>
        </Link>
      )}
      <a
        href={SITE.whatsappUrl}
        className="s-sticky-cta-btn"
        target="_blank"
        rel="noopener noreferrer"
      >
        <IconWhatsApp />
        <span>WhatsApp</span>
        <span className="sr-only">
          {" "}
          ({SITE.phoneDisplay}, se abre en una pestaña nueva)
        </span>
      </a>
    </div>
  );
}
