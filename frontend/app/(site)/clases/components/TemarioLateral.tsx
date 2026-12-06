"use client";

import Link from "next/link";
import { gruposPorUnidad } from "../../../lib/teoria/grupos";
import type { TeoriaTema } from "../../../lib/teoria/types";

export function TemarioLateral({
  slug,
  temas,
  actual,
  hayTest,
  hrefMapa,
}: {
  slug: string;
  temas: TeoriaTema[];
  actual: string;
  hayTest: boolean;
  /** Enlace al roadmap (Java `#temas-java`). */
  hrefMapa?: string;
}) {
  const grupos = gruposPorUnidad(temas);

  return (
    <nav aria-label="Temario" className="s-rail-nav" key={actual}>
      <p className="s-muted s-mono text-sm uppercase tracking-wider">Temario</p>
      {hrefMapa ? (
        <p className="mt-3">
          <Link href={hrefMapa} className="s-link s-mono text-sm">
            Mapa del temario
          </Link>
        </p>
      ) : null}
      {grupos.map((grupo) => {
        const tieneActual = grupo.temas.some((tema) => tema.slug === actual);
        return (
          <details
            key={grupo.titulo}
            className="s-rail-grupo"
            defaultOpen={tieneActual}
          >
            <summary className="s-rail-grupo-summary">{grupo.titulo}</summary>
            <ol className="mt-2">
              {grupo.temas.map((tema) => (
                <li key={tema.slug}>
                  <Link
                    href={`/clases/${slug}/teoria/${tema.slug}`}
                    aria-current={tema.slug === actual ? "page" : undefined}
                  >
                    <span className="s-muted s-mono">
                      {String(tema.orden).padStart(2, "0")}
                    </span>
                    <span>{tema.titulo}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </details>
        );
      })}
      {hayTest && (
        <p className="s-rail-acciones">
          <Link href={`/clases/${slug}/test?entrada=ayuda`}>Test</Link>
          <Link href={`/clases/${slug}/test?entrada=examen`}>Examen</Link>
        </p>
      )}
    </nav>
  );
}
