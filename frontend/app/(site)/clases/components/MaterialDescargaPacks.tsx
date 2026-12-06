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
 * El alumno elige qué packs bajar (teoría, pendientes, resueltos, prácticas).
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
  const href =
    packs.length > 0
      ? `/api/clases/java/material/${temaSlug}/zip?packs=${packs.join(",")}`
      : null;

  return (
    <div className="s-material-descarga">
      <p className="s-muted text-sm leading-relaxed">
        Elige qué quieres bajar. Puedes mezclar teoría, pendientes, resueltos y
        prácticas.
      </p>
      <ul className="s-material-descarga-list mt-4">
        {ORDEN.map((id) => {
          const n = conteos[id];
          const disabled = n <= 0;
          return (
            <li key={id}>
              <label
                className={
                  disabled
                    ? "s-material-descarga-item s-material-descarga-item--off"
                    : "s-material-descarga-item"
                }
              >
                <input
                  type="checkbox"
                  checked={seleccion.has(id) && !disabled}
                  disabled={disabled}
                  onChange={() => toggle(id)}
                />
                <span>
                  {ETIQUETAS[id]}
                  {disabled ? " (vacío)" : ` (${n})`}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <p className="mt-5">
        {href ? (
          <a className="s-btn s-btn-secondary" href={href} download>
            Descargar selección
          </a>
        ) : (
          <button type="button" className="s-btn-secondary" disabled>
            Descargar selección
          </button>
        )}
      </p>
    </div>
  );
}
