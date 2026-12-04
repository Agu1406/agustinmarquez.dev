import Link from "next/link";
import { CLASES } from "../lib/clases";
import { CLASES_FOOTER_SLUGS } from "../lib/seo";
import { LEGAL, PROJECTS, SITE, legalLocalidadProvincia } from "../lib/site";

const clasesFooter = CLASES_FOOTER_SLUGS.map((slug) =>
  CLASES.find((clase) => clase.slug === slug),
).filter((clase): clase is (typeof CLASES)[number] => Boolean(clase));

const iconProps = {
  className: "s-footer-icon",
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true as const,
  focusable: false as const,
};

function IconMail() {
  return (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg
      className="s-footer-icon"
      width={18}
      height={18}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M187.58,144.84l-32-16a8,8,0,0,0-8,.5l-14.69,9.8a40.55,40.55,0,0,1-16-16l9.8-14.69a8,8,0,0,0,.5-8l-16-32A8,8,0,0,0,104,64a40,40,0,0,0-40,40,88.1,88.1,0,0,0,88,88,40,40,0,0,0,40-40A8,8,0,0,0,187.58,144.84ZM152,176a72.08,72.08,0,0,1-72-72A24,24,0,0,1,99.29,80.46l11.48,23L101,118a8,8,0,0,0-.73,7.51,56.47,56.47,0,0,0,30.15,30.15A8,8,0,0,0,138,155l14.61-9.74,23,11.48A24,24,0,0,1,152,176ZM128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z" />
    </svg>
  );
}

function IconGitHub() {
  return (
    <svg
      className="s-footer-icon"
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.7-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 7.5c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .26.18.59.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg
      className="s-footer-icon"
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3.5 9.75h3V20.5h-3V9.75ZM9.75 9.75h2.87v1.46h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6v6.25h-3v-5.54c0-1.32-.02-3.02-1.84-3.02-1.84 0-2.12 1.44-2.12 2.92v5.64h-3V9.75Z" />
    </svg>
  );
}

function IconExternal() {
  return (
    <svg {...iconProps}>
      <path d="M14 4h6v6" />
      <path d="M10 14L20 4" />
      <path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

function IconDoc() {
  return (
    <svg {...iconProps}>
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6" />
      <path d="M9 17h4" />
    </svg>
  );
}

function IconShield() {
  return (
    <svg {...iconProps}>
      <path d="M12 3l8 3v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-3z" />
      <path d="M9.5 12l2 2 3.5-4" />
    </svg>
  );
}

function IconRights() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 9h8" />
      <path d="M8 13h8" />
      <path d="M8 17h5" />
    </svg>
  );
}

function IconCookie() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="8" />
      <circle cx="9" cy="10" r="1" fill="currentColor" stroke="none" />
      <circle cx="14" cy="9" r="1" fill="currentColor" stroke="none" />
      <circle cx="11" cy="14" r="1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="14" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconCode() {
  return (
    <svg {...iconProps}>
      <path d="M8 7L3 12l5 5" />
      <path d="M16 7l5 5-5 5" />
      <path d="M13 5l-2 14" />
    </svg>
  );
}

function IconGrid() {
  return (
    <svg {...iconProps}>
      <rect x="4" y="4" width="6" height="6" rx="1" />
      <rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" />
      <rect x="14" y="14" width="6" height="6" rx="1" />
    </svg>
  );
}

/**
 * Pie oscuro sobre sitio claro: legal, clases, proyectos, contacto (NAP) e iconos SVG propios.
 */
export default function Footer() {
  return (
    <footer className="s-footer">
      <div className="mx-auto grid w-full max-w-5xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <nav aria-label="Información legal">
          <h2 className="s-footer-heading s-mono text-sm uppercase tracking-wider">
            Información
          </h2>
          <ul className="mt-4 flex flex-col gap-2">
            <li>
              <Link href="/aviso-legal" className="s-footer-link-icon s-link">
                <IconDoc />
                <span>Aviso legal</span>
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className="s-footer-link-icon s-link">
                <IconShield />
                <span>Privacidad</span>
              </Link>
            </li>
            <li>
              <Link href="/derechos" className="s-footer-link-icon s-link">
                <IconRights />
                <span>Derechos</span>
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="s-footer-link-icon s-link">
                <IconCookie />
                <span>Cookies</span>
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Clases">
          <h2 className="s-footer-heading s-mono text-sm uppercase tracking-wider">
            Clases
          </h2>
          <ul className="mt-4 flex flex-col gap-2">
            {clasesFooter.map((clase) => (
              <li key={clase.slug}>
                <Link
                  href={`/clases/${clase.slug}`}
                  className="s-footer-link-icon s-link"
                >
                  <IconCode />
                  <span>{clase.nombre}</span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/clases" className="s-footer-link-icon s-link">
                <IconGrid />
                <span>Ver todas</span>
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Proyectos">
          <h2 className="s-footer-heading s-mono text-sm uppercase tracking-wider">
            Proyectos
          </h2>
          <ul className="mt-4 flex flex-col gap-2">
            {PROJECTS.map((project) => (
              <li key={project.url}>
                <a
                  href={project.url}
                  className="s-footer-link-icon s-link"
                  target="_blank"
                  rel={
                    project.nofollow
                      ? "noopener noreferrer nofollow"
                      : "noopener noreferrer"
                  }
                >
                  <IconExternal />
                  <span>{project.name}</span>
                  <span className="sr-only"> (se abre en una pestaña nueva)</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Contacto">
          <h2 className="s-footer-heading s-mono text-sm uppercase tracking-wider">
            Contacto
          </h2>
          <p className="s-footer-nap mt-4 text-sm leading-relaxed">
            {LEGAL.titular}
            <br />
            {legalLocalidadProvincia()}
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            <li>
              <a href={`mailto:${SITE.email}`} className="s-footer-link-icon s-link">
                <IconMail />
                <span>{SITE.email}</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsappUrl}
                className="s-footer-link-icon s-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconWhatsApp />
                <span>{SITE.phoneDisplay}</span>
                <span className="sr-only">
                  {" "}
                  (WhatsApp, se abre en una pestaña nueva)
                </span>
              </a>
            </li>
            <li>
              <a
                href={SITE.github}
                className="s-footer-link-icon s-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconGitHub />
                <span>GitHub</span>
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </li>
            <li>
              <a
                href={SITE.linkedin}
                className="s-footer-link-icon s-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconLinkedIn />
                <span>LinkedIn</span>
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="s-footer-rule">
        <p className="s-footer-copy mx-auto w-full max-w-5xl px-6 py-5 text-sm">
          &copy; {new Date().getFullYear()} {SITE.name}. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
