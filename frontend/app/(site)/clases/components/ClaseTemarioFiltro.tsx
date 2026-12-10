"use client";

import { startTransition, type ReactNode } from "react";
import type { TeoriaEvaluacion } from "../../../lib/teoria/types";

const OPCIONES: readonly TeoriaEvaluacion[] = ["EV1", "EV2", "EV3"];

type Props = {
  value: TeoriaEvaluacion;
  onChange: (ev: TeoriaEvaluacion) => void;
  children: ReactNode;
};

/**
 * Chips EV1 | EV2 | EV3 (una evaluación visible). Sin JS se ve EV1 por CSS.
 *
 * @author Agu1406
 * @since 04/12/2026
 * @version 1.0.0
 */
export function ClaseTemarioFiltro({ value, onChange, children }: Props) {
  return (
    <div className="s-clase-temario" data-filtro={value.toLowerCase()}>
      <div
        className="s-clase-temario-filtro"
        role="group"
        aria-label="Elegir evaluación del temario"
      >
        {OPCIONES.map((opcion) => {
          const pressed = value === opcion;
          return (
            <button
              key={opcion}
              type="button"
              className="s-clase-temario-filtro-chip"
              aria-pressed={pressed}
              onClick={() => {
                startTransition(() => onChange(opcion));
              }}
            >
              {opcion}
            </button>
          );
        })}
      </div>
      <div className="s-clase-temario-grupos mt-8">{children}</div>
    </div>
  );
}
