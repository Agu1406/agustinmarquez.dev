"use client";

import Link from "next/link";
import type { TeoriaTema } from "../../../lib/teoria/types";
import type { ProgresoEstado } from "../../../lib/teoria/progresoLocal";
import { ProgresoMarca } from "./ProgresoMarca";

type Props = {
  slugAsignatura: string;
  temas: readonly TeoriaTema[];
  estadoDe: (temaSlug: string) => ProgresoEstado;
  onCiclar: (temaSlug: string) => void;
};

function TemaChevron() {
  return (
    <svg
      className="s-tema-chevron"
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
    >
      <path d="M7 4l6 6-6 6" />
    </svg>
  );
}

/**
 * Lista de temas con espina vertical y marca de progreso.
 */
export function TemarioCamino({
  slugAsignatura,
  temas,
  estadoDe,
  onCiclar,
}: Props) {
  return (
    <ol className="s-java-camino">
      {temas.map((tema) => {
        const estado = estadoDe(tema.slug);
        const href = `/clases/${slugAsignatura}/teoria/${tema.slug}`;
        return (
          <li
            key={tema.slug}
            className={`s-java-camino-item s-java-camino-item--${estado}`}
          >
            <div className="s-java-camino-mark">
              <ProgresoMarca
                estado={estado}
                temaTitulo={tema.titulo}
                onCiclar={() => onCiclar(tema.slug)}
              />
            </div>
            <Link href={href} className="s-java-camino-link group">
              <span className="s-muted s-mono text-sm">
                {String(tema.orden).padStart(2, "0")}
              </span>
              <span className="s-java-camino-title">{tema.titulo}</span>
              <span className="s-muted s-mono text-sm">
                {tema.nivel} · {tema.lecturaMin} min
              </span>
              <TemaChevron />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
