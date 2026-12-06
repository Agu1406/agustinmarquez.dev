"use client";

import {
  labelCiclo,
  labelEstado,
  type ProgresoEstado,
} from "../../../lib/teoria/progresoLocal";

type Props = {
  estado: ProgresoEstado;
  onCiclar: () => void;
  /** Título del tema para aria. */
  temaTitulo: string;
};

function IconoMarca({ estado }: { estado: ProgresoEstado }) {
  if (estado === "done") {
    return (
      <svg
        className="s-java-marca-icon"
        width={18}
        height={18}
        viewBox="0 0 18 18"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
        focusable={false}
      >
        <path d="M4 9.5l3.2 3.2L14 5.5" />
      </svg>
    );
  }
  if (estado === "learning") {
    return <span className="s-java-marca-dot" aria-hidden />;
  }
  return <span className="s-java-marca-ring" aria-hidden />;
}

/**
 * Botón que cicla unset → learning → done → unset.
 */
export function ProgresoMarca({ estado, onCiclar, temaTitulo }: Props) {
  return (
    <button
      type="button"
      className={`s-java-marca s-java-marca--${estado}`}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onCiclar();
      }}
      aria-label={`${labelCiclo(estado)}: ${temaTitulo}`}
      title={`${labelEstado(estado)}. ${labelCiclo(estado)}.`}
    >
      <IconoMarca estado={estado} />
      <span className="sr-only">{labelEstado(estado)}</span>
    </button>
  );
}
