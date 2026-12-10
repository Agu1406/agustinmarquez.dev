"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { gruposPorUnidad } from "../../../lib/teoria/grupos";
import type { TeoriaTema } from "../../../lib/teoria/types";

function GrupoDetails({
  titulo,
  abiertoInicial,
  children,
}: {
  titulo: string;
  abiertoInicial: boolean;
  children: ReactNode;
}) {
  const [abierto, setAbierto] = useState(abiertoInicial);

  return (
    <details
      className="s-rail-grupo"
      open={abierto}
      onToggle={(evento) => {
        setAbierto(evento.currentTarget.open);
      }}
    >
      <summary className="s-rail-grupo-summary">{titulo}</summary>
      {children}
    </details>
  );
}

/**
 * Rail lateral del temario: grupos por unidad y enlace al tema actual.
 *
 * @author Agu1406
 * @since 27/11/2026
 * @version 1.0.0
 */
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
  /** Enlace al roadmap (`#temas-{slug}`). */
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
          <GrupoDetails
            key={grupo.titulo}
            titulo={grupo.titulo}
            abiertoInicial={tieneActual}
          >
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
          </GrupoDetails>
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
