import Link from "next/link";
import { CLASES, type Clase } from "../../../lib/clases";
import { getTemario } from "../../../lib/teoria";
import { getBanco } from "../../../lib/tests/bancos";

function estadoClase(clase: Clase): string {
  const hayTest = getBanco(clase.slug).length > 0;
  const hayApuntes = Boolean(getTemario(clase.slug));
  if (hayTest && hayApuntes) return "Apuntes y test";
  if (hayTest) return "Test listo";
  if (hayApuntes) return "Apuntes";
  return clase.grupo;
}

/**
 * Rejilla de logos clickables → `/clases/<slug>`.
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
            <li key={clase.slug}>
              <Link
                href={`/clases/${clase.slug}`}
                className="s-clases-tile"
              >
                <span className="s-clases-tile-logo">
                  {/* SVG local: img evita restricciones de next/image. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={clase.image.src}
                    alt={clase.image.alt}
                    width={160}
                    height={160}
                  />
                </span>
                <span className="s-clases-tile-name">{clase.nombre}</span>
                <span className="s-clases-tile-meta s-mono">
                  {estadoClase(clase)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
