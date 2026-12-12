"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { gruposPorUnidad } from "../../../lib/teoria/grupos";
import type { TeoriaTema } from "../../../lib/teoria/types";

function GrupoDetails({
  titulo,
  abierto,
  onToggleGrupo,
  children,
}: {
  titulo: string;
  abierto: boolean;
  onToggleGrupo: (titulo: string, abierto: boolean) => void;
  children: ReactNode;
}) {
  return (
    <details
      className="s-rail-grupo"
      open={abierto}
      onToggle={(evento) => {
        onToggleGrupo(titulo, evento.currentTarget.open);
      }}
    >
      <summary className="s-rail-grupo-summary">{titulo}</summary>
      {children}
    </details>
  );
}

/**
 * Rail lateral del temario: grupos por unidad y enlace al tema actual.
 * Acordeón cerrado al montar; solo un grupo abierto a la vez (sin scroll interno).
 *
 * @author Agu1406
 * @since 27/11/2026
 * @version 1.1.1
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
  const [grupoAbierto, setGrupoAbierto] = useState<string | null>(null);

  function onToggleGrupo(titulo: string, abierto: boolean) {
    setGrupoAbierto((prev) => {
      if (abierto) return titulo;
      return prev === titulo ? null : prev;
    });
  }

  return (
    <nav aria-label="Temario" className="s-rail-nav" key={actual}>
      <div className="s-rail-nav-cabecera">
        <p className="s-muted s-mono s-text-ui uppercase tracking-wider m-0">
          Temario
        </p>
        {hrefMapa ? (
          <p className="mt-2 mb-0">
            <Link href={hrefMapa} className="s-link s-mono s-text-ui">
              Mapa del temario
            </Link>
          </p>
        ) : null}
      </div>
      <div className="s-rail-nav-grupos">
        {grupos.map((grupo) => (
          <GrupoDetails
            key={grupo.titulo}
            titulo={grupo.titulo}
            abierto={grupoAbierto === grupo.titulo}
            onToggleGrupo={onToggleGrupo}
          >
            <ol className="s-rail-grupo-lista">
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
        ))}
      </div>
      {hayTest && (
        <p className="s-rail-acciones">
          <Link href={`/clases/${slug}/test?entrada=ayuda`}>Test</Link>
          <Link href={`/clases/${slug}/test?entrada=examen`}>Examen</Link>
        </p>
      )}
    </nav>
  );
}
