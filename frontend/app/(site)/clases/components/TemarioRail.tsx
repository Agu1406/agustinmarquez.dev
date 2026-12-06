"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { TEMARIO_RAIL_KEY } from "../../../lib/teoria/temarioRail";
import type { TeoriaTema } from "../../../lib/teoria/types";
import { TemarioLateral } from "./TemarioLateral";

type Props = {
  slug: string;
  temas: TeoriaTema[];
  actual: string;
  hayTest: boolean;
  hrefMapa?: string;
  children: ReactNode;
};

function leerPreferencia(): boolean | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(TEMARIO_RAIL_KEY);
    if (raw === "1") return true;
    if (raw === "0") return false;
  } catch {
    /* modo privado */
  }
  return null;
}

function guardarPreferencia(abierto: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(TEMARIO_RAIL_KEY, abierto ? "1" : "0");
  } catch {
    /* cuota / modo privado */
  }
}

function Chevron({ abierto }: { abierto: boolean }) {
  return (
    <svg
      className="s-temario-rail-chevron"
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
    >
      {abierto ? (
        <path d="M10 3.5L5.5 8l4.5 4.5" />
      ) : (
        <path d="M6 3.5L10.5 8 6 12.5" />
      )}
    </svg>
  );
}

/**
 * Shell del temario: panel izquierdo abrible/cerrable (preferencia en localStorage).
 */
export function TemarioRail({
  slug,
  temas,
  actual,
  hayTest,
  hrefMapa,
  children,
}: Props) {
  const panelId = useId();
  const [abierto, setAbierto] = useState(true);
  const [hidratado, setHidratado] = useState(false);

  useEffect(() => {
    const esDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (!esDesktop) {
      setAbierto(false);
      setHidratado(true);
      return;
    }
    const preferencia = leerPreferencia();
    setAbierto(preferencia !== null ? preferencia : true);
    setHidratado(true);
  }, []);

  function alternar() {
    if (!window.matchMedia("(min-width: 768px)").matches) return;
    setAbierto((prev) => {
      const next = !prev;
      guardarPreferencia(next);
      return next;
    });
  }

  const shellClass = [
    "s-temario-shell",
    abierto ? "s-temario-shell--abierto" : "s-temario-shell--cerrado",
    hidratado ? "s-temario-shell--listo" : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={shellClass}>
      <aside className="s-temario-rail">
        <button
          type="button"
          className="s-temario-rail-toggle"
          aria-expanded={abierto}
          aria-controls={panelId}
          onClick={alternar}
        >
          <Chevron abierto={abierto} />
          <span className="s-temario-rail-toggle-label">
            {abierto ? "Cerrar temario" : "Abrir temario"}
          </span>
        </button>
        <div
          id={panelId}
          className="s-temario-rail-panel"
          hidden={!abierto}
        >
          <TemarioLateral
            slug={slug}
            temas={temas}
            actual={actual}
            hayTest={hayTest}
            hrefMapa={hrefMapa}
          />
        </div>
      </aside>
      <div className="s-temario-main">{children}</div>
    </div>
  );
}
