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
  /** Muestra el estado en texto junto al icono. */
  conEtiqueta?: boolean;
};

function IconoMarca({ estado }: { estado: ProgresoEstado }) {
  if (estado === "done") {
    return (
      <svg
        className="s-clase-temario-marca-icon"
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
    return <span className="s-clase-temario-marca-dot" aria-hidden />;
  }
  return <span className="s-clase-temario-marca-ring" aria-hidden />;
}

/**
 * Botón que cicla pendiente → en progreso → completado → pendiente.
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.0.0
 */
export function ProgresoMarca({
  estado,
  onCiclar,
  temaTitulo,
  conEtiqueta = false,
}: Props) {
  return (
    <button
      type="button"
      className={[
        "s-clase-temario-marca",
        `s-clase-temario-marca--${estado}`,
        conEtiqueta ? "s-clase-temario-marca--etiqueta" : null,
      ]
        .filter(Boolean)
        .join(" ")}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onCiclar();
      }}
      aria-label={`${labelCiclo(estado)}: ${temaTitulo}`}
      title={`${labelEstado(estado)}. ${labelCiclo(estado)}.`}
    >
      <IconoMarca estado={estado} />
      {conEtiqueta ? (
        <span className="s-clase-temario-marca-texto">{labelEstado(estado)}</span>
      ) : (
        <span className="sr-only">{labelEstado(estado)}</span>
      )}
    </button>
  );
}

/** Iconos de la leyenda (sin botón). */
export function ProgresoMarcaIcono({ estado }: { estado: ProgresoEstado }) {
  return (
    <span
      className={`s-clase-temario-marca s-clase-temario-marca--leyenda s-clase-temario-marca--${estado}`}
      aria-hidden
    >
      <IconoMarca estado={estado} />
    </span>
  );
}
