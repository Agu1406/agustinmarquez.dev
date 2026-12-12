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
    <span className="s-clases-tile-type" aria-hidden="true">
      {clase.nombre}
    </span>
  );
}

/**
 * Rejilla de materias: pictograma o texto accent; solo «Ver más» enlaza.
 *
 * @author Agu1406
 * @since 04/12/2026
 * @version 1.2.0
 */
export function ClasesCatalogoGrid() {
  return (
    <section
      aria-labelledby="titulo-materias"
      className="s-band s-band-dark scroll-mt-16"
    >
      <div className="s-band-inner s-band-inner--5xl">
        <h2 id="titulo-materias" className="s-band-heading">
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
        <p className="s-muted s-text-caption mt-8">
          Pictogramas estilo Simple Icons tintados con la paleta del sitio;
          marcas de sus titulares. Uso informativo en el catálogo. No implica
          afiliación ni endorsement. Detalle en{" "}
          <Link href="/aviso-legal" className="s-link">
            aviso legal
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
