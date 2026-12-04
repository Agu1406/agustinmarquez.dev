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
 */
export function JavaTemarioFiltro({ value, onChange, children }: Props) {
  return (
    <div className="s-java-temario" data-filtro={value.toLowerCase()}>
      <div
        className="s-java-filtro"
        role="group"
        aria-label="Elegir evaluación del temario"
      >
        {OPCIONES.map((opcion) => {
          const pressed = value === opcion;
          return (
            <button
              key={opcion}
              type="button"
              className="s-java-filtro-chip"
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
      <div className="s-java-temario-grupos mt-8 flex flex-col gap-12">
        {children}
      </div>
    </div>
  );
}
