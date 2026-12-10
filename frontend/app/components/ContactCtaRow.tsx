import Link from "next/link";
import { SITE } from "../lib/site";

type Props = {
  className?: string;
  /** Destino del botón primario. Por defecto mailto del titular. */
  primaryHref?: string;
  primaryLabel?: string;
  /** Si true, el primario usa next/link (ruta interna). */
  primaryInternal?: boolean;
  /**
 *    * Destino del secundario. Por defecto WhatsApp.
   * Ignorado si `hideSecondary`.
   */
  secondaryHref?: string;
  secondaryLabel?: string;
  secondaryInternal?: boolean;
  /** Si true, abre el secundario en pestaña nueva (p. ej. WhatsApp). */
  secondaryExternal?: boolean;
  /** Oculta el botón secundario por completo. */
  hideSecondary?: boolean;
  /** @deprecated Usa `hideSecondary`. */
  hideWhatsApp?: boolean;
};

/**
 * Fila CTA primario + secundario (por defecto correo + WhatsApp).
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.0.0
 */
export function ContactCtaRow({
  className,
  primaryHref = `mailto:${SITE.email}`,
  primaryLabel = "¡Enviar un correo!",
  primaryInternal = false,
  secondaryHref = SITE.whatsappUrl,
  secondaryLabel = "WhatsApp",
  secondaryInternal = false,
  secondaryExternal = secondaryHref === SITE.whatsappUrl,
  hideSecondary = false,
  hideWhatsApp = false,
}: Props) {
  const rowClass = ["s-cta-row", className].filter(Boolean).join(" ");
  const showSecondary = !(hideSecondary || hideWhatsApp);
  const secondaryIsWhatsApp = secondaryHref === SITE.whatsappUrl;

  const secondary = showSecondary ? (
    secondaryInternal ? (
      <Link href={secondaryHref} className="s-btn-secondary">
        {secondaryLabel}
      </Link>
    ) : (
      <a
        href={secondaryHref}
        className="s-btn-secondary"
        {...(secondaryExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {secondaryLabel}
        {secondaryIsWhatsApp ? (
          <span className="sr-only">
            {" "}
            ({SITE.phoneDisplay}, se abre en una pestaña nueva)
          </span>
        ) : secondaryExternal ? (
          <span className="sr-only"> (se abre en una pestaña nueva)</span>
        ) : null}
      </a>
    )
  ) : null;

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
      {secondary}
    </div>
  );
}
