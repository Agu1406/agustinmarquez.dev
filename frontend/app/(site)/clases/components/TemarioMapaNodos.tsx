"use client";

import Link from "next/link";
import {
  labelEstado,
  type ProgresoEstado,
} from "../../../lib/teoria/progresoLocal";
import type { TeoriaTema } from "../../../lib/teoria/types";
import { ProgresoMarca } from "./ProgresoMarca";

type Props = {
  slugAsignatura: string;
  temas: readonly TeoriaTema[];
  estadoDe: (temaSlug: string) => ProgresoEstado;
  onCiclar: (temaSlug: string) => void;
};

/** Título corto en tarjeta; el canónico sigue en la página del tema. */
function tituloTarjeta(titulo: string): string {
  return titulo.startsWith("Repaso de ") ? "Repaso" : titulo;
}

/**
 * Rejilla de nodos-tema: franja (orden + estado + marca) y título enlace.
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.0.0
 */
export function TemarioMapaNodos({
  slugAsignatura,
  temas,
  estadoDe,
  onCiclar,
}: Props) {
  return (
    <ol className="s-clase-temario-diagrama-fila">
      {temas.map((tema) => {
        const estado = estadoDe(tema.slug);
        const href = `/clases/${slugAsignatura}/teoria/${tema.slug}`;
        const orden = String(tema.orden).padStart(2, "0");
        const etiqueta = tituloTarjeta(tema.titulo);
        return (
          <li
            key={tema.slug}
            className={`s-clase-temario-diagrama-nodo s-clase-temario-diagrama-nodo--${estado}`}
          >
            <div className="s-clase-temario-diagrama-nodo-head">
              <span className="s-clase-temario-diagrama-nodo-head-meta">
                <span className="s-mono s-clase-temario-diagrama-nodo-orden">
                  {orden}
                </span>
                <span className="s-clase-temario-diagrama-nodo-estado" aria-hidden>
                  {labelEstado(estado)}
                </span>
              </span>
              <ProgresoMarca
                estado={estado}
                temaTitulo={tema.titulo}
                onCiclar={() => onCiclar(tema.slug)}
              />
            </div>
            <Link
              href={href}
              className="s-clase-temario-diagrama-nodo-link"
              title={tema.titulo}
            >
              <span className="s-clase-temario-diagrama-nodo-title">{etiqueta}</span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
