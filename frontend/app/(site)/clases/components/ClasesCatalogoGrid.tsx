import Link from "next/link";
import type { CSSProperties } from "react";
import { CLASES, type Clase } from "../../../lib/clases";

function TileMark({ clase }: { clase: Clase }) {
  const { image } = clase;
  if (image.kind === "logo") {
    const style = {
      "--s-logo-url": `url(${image.src})`,
    } as CSSProperties;
    return (
      <span
        className="s-clases-tile-mark"
        style={style}
        role="img"
        aria-label={image.alt}
      />
    );
  }

  return (
    // SVG / marca tipográfica local.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image.src} alt={image.alt} width={160} height={160} />
  );
}

/**
 * Rejilla de materias: pictograma + nombre; solo «Ver más» enlaza a la ficha.
 * Logos tintados con `--s-accent` (no hex de marca).
 */
export function ClasesCatalogoGrid() {
  return (
    <section
      aria-labelledby="titulo-materias"
      className="s-band s-band-dark scroll-mt-16"
    >
      <div className="s-band-inner">
        <h2
          id="titulo-materias"
          className="s-muted s-mono text-sm uppercase tracking-wider"
        >
          Materias
        </h2>
        <ul className="s-clases-grid mt-6">
          {CLASES.map((clase) => (
            <li key={clase.slug} className="s-clases-tile">
              <span className="s-clases-tile-logo">
                <TileMark clase={clase} />
              </span>
              <span className="s-clases-tile-name">{clase.nombre}</span>
              <Link
                href={`/clases/${clase.slug}`}
                className="s-btn s-clases-tile-cta"
              >
                Ver más
                <span className="sr-only">: {clase.nombre}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
