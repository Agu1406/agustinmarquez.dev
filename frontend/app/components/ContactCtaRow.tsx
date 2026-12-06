import Link from "next/link";
import { SITE } from "../lib/site";

type Props = {
  className?: string;
  /** Destino del botón primario. Por defecto mailto del titular. */
  primaryHref?: string;
  primaryLabel?: string;
  /** Si true, el primario usa next/link (ruta interna). */
  primaryInternal?: boolean;
  hideWhatsApp?: boolean;
};

/**
 * Fila CTA correo (o enlace interno) + WhatsApp con a11y del teléfono.
 */
export function ContactCtaRow({
  className,
  primaryHref = `mailto:${SITE.email}`,
  primaryLabel = "¡Enviar un correo!",
  primaryInternal = false,
  hideWhatsApp = false,
}: Props) {
  const rowClass = ["s-cta-row", className].filter(Boolean).join(" ");

  return (
    <div className={rowClass}>
      {primaryInternal ? (
        <Link href={primaryHref} className="s-btn">
          {primaryLabel}
        </Link>
      ) : (
        <a href={primaryHref} className="s-btn">
          {primaryLabel}
        </a>
      )}
      {hideWhatsApp ? null : (
        <a
          href={SITE.whatsappUrl}
          className="s-btn-secondary"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp
          <span className="sr-only">
            {" "}
            ({SITE.phoneDisplay}, se abre en una pestaña nueva)
          </span>
        </a>
      )}
    </div>
  );
}
