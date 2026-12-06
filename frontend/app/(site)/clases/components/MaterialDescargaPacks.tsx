"use client";

import { useMemo, useState } from "react";
import type { MaterialPackId } from "../../../lib/teoria/materialJava";

type Props = {
  temaSlug: string;
  conteos: Record<MaterialPackId, number>;
};

const ETIQUETAS: Record<MaterialPackId, string> = {
  teoria: "Teoría",
  pendientes: "Pendientes",
  resueltos: "Resueltos",
  practicas: "Prácticas",
};

const ORDEN: MaterialPackId[] = [
  "teoria",
  "pendientes",
  "resueltos",
  "practicas",
];

/**
 * Descarga compacta: CTA a pendientes + details para elegir packs (solo no vacíos).
 */
export function MaterialDescargaPacks({ temaSlug, conteos }: Props) {
  const disponibles = useMemo(
    () => ORDEN.filter((id) => conteos[id] > 0),
    [conteos],
  );

  const [seleccion, setSeleccion] = useState<Set<MaterialPackId>>(() => {
    const inicial = new Set<MaterialPackId>();
    if (conteos.pendientes > 0) inicial.add("pendientes");
    else if (conteos.teoria > 0) inicial.add("teoria");
    return inicial;
  });

  if (disponibles.length === 0) {
    return (
      <p className="s-muted text-sm leading-relaxed">
        Este U0X aún no tiene ficheros para descargar.
      </p>
    );
  }

  function toggle(id: MaterialPackId) {
    setSeleccion((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const packs = ORDEN.filter((id) => seleccion.has(id) && conteos[id] > 0);
  const hrefSeleccion =
    packs.length > 0
      ? `/api/clases/java/material/${temaSlug}/zip?packs=${packs.join(",")}`
      : null;
  const hrefPendientes =
    conteos.pendientes > 0
      ? `/api/clases/java/material/${temaSlug}/zip?packs=pendientes`
      : null;

  return (
    <div className="s-material-descarga" id="material-descarga">
      <p className="s-muted text-sm leading-relaxed">
        Baja el pack de pendientes o elige qué mezclar (teoría, resueltos,
        prácticas).
      </p>
      {hrefPendientes ? (
        <p className="mt-4">
          <a className="s-btn s-btn-secondary" href={hrefPendientes} download>
            Descargar pendientes ({conteos.pendientes})
          </a>
        </p>
      ) : null}
      <details className="s-material-descarga-details mt-4">
        <summary>Elegir packs</summary>
        <ul className="s-material-descarga-list mt-3">
          {disponibles.map((id) => {
            const n = conteos[id];
            return (
              <li key={id}>
                <label className="s-material-descarga-item">
                  <input
                    type="checkbox"
                    checked={seleccion.has(id)}
                    onChange={() => toggle(id)}
                  />
                  <span>
                    {ETIQUETAS[id]} ({n})
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
        <p className="mt-4">
          {hrefSeleccion ? (
            <a className="s-btn s-btn-secondary" href={hrefSeleccion} download>
              Descargar selección
            </a>
          ) : (
            <button type="button" className="s-btn-secondary" disabled>
              Descargar selección
            </button>
          )}
        </p>
      </details>
    </div>
  );
}
