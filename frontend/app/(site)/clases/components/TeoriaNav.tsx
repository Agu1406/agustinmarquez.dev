import Link from "next/link";

type Props = {
  slug: string;
  anterior: { slug: string; titulo: string } | null;
  siguiente: { slug: string; titulo: string } | null;
  hrefTemario: string | null;
  fichaHref: string;
  cierreTitulo?: string;
};

function IconoAnterior() {
  return (
    <svg
      className="s-teoria-nav-icon"
      width={32}
      height={32}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden
      focusable={false}
    >
      <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
    </svg>
  );
}

function IconoSiguiente() {
  return (
    <svg
      className="s-teoria-nav-icon"
      width={32}
      height={32}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden
      focusable={false}
    >
      <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
    </svg>
  );
}

function IconoTemario() {
  return (
    <svg
      className="s-teoria-nav-icon"
      width={32}
      height={32}
      viewBox="0 0 256 256"
      fill="currentColor"
      aria-hidden
      focusable={false}
    >
      <path d="M216,40H136V24a8,8,0,0,0-16,0V40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V96H216Zm0-80H40V56H216Z" />
    </svg>
  );
}

/**
 * Anterior / temario / siguiente con estilo CTA en flujo (no sticky).
 *
 * @author Agu1406
 * @since 13/12/2026
 * @version 1.0.0
 */
export function TeoriaNav({
  slug,
  anterior,
  siguiente,
  hrefTemario,
  fichaHref,
  cierreTitulo = "Test y reserva",
}: Props) {
  return (
    <nav className="s-teoria-nav s-band" aria-label="Navegación del temario">
      <div className="s-band-inner s-band-inner--5xl s-teoria-nav-inner">
        {anterior ? (
          <Link
            href={`/clases/${slug}/teoria/${anterior.slug}`}
            className="s-teoria-nav-cta s-teoria-nav-cta--sec"
          >
            <IconoAnterior />
            <span className="s-teoria-nav-cta-label">
              <span className="s-teoria-nav-cta-meta">Anterior</span>
              <span className="s-teoria-nav-cta-title">{anterior.titulo}</span>
            </span>
          </Link>
        ) : (
          <span className="s-teoria-nav-spacer" aria-hidden />
        )}

        {hrefTemario ? (
          <Link href={hrefTemario} className="s-teoria-nav-cta s-teoria-nav-cta--mid">
            <IconoTemario />
            <span className="s-teoria-nav-cta-label">
              <span className="s-teoria-nav-cta-title">Volver al temario</span>
            </span>
          </Link>
        ) : null}

        {siguiente ? (
          <Link
            href={`/clases/${slug}/teoria/${siguiente.slug}`}
            className="s-teoria-nav-cta s-teoria-nav-cta--pri"
          >
            <span className="s-teoria-nav-cta-label s-teoria-nav-cta-label--end">
              <span className="s-teoria-nav-cta-meta">Siguiente</span>
              <span className="s-teoria-nav-cta-title">{siguiente.titulo}</span>
            </span>
            <IconoSiguiente />
          </Link>
        ) : (
          <Link
            href={fichaHref}
            className="s-teoria-nav-cta s-teoria-nav-cta--pri"
          >
            <span className="s-teoria-nav-cta-label s-teoria-nav-cta-label--end">
              <span className="s-teoria-nav-cta-meta">Ficha</span>
              <span className="s-teoria-nav-cta-title">{cierreTitulo}</span>
            </span>
            <IconoSiguiente />
          </Link>
        )}
      </div>
    </nav>
  );
}