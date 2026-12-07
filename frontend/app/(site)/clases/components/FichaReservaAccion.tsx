"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SiteAviso } from "../../../components/SiteAviso";
import {
  calLinkReserva,
  pathReserva,
  urlReserva,
  type Clase,
} from "../../../lib/clases";
import { CalBooker } from "./CalBooker";

type Props = {
  /** Materia; si falta, reserva general. */
  clase?: Pick<Clase, "slug" | "nombre" | "evento">;
  /** `ficha`: calendario bajo demanda. `pagina`: abre tras el primer paint (sin enlace a /reservar). */
  contexto?: "ficha" | "pagina";
  /** Día preseleccionado YYYY-MM-DD. */
  selectedDate?: string;
  /** Contenido del aviso de días (bare), sin aside propio. */
  children: ReactNode;
};

/**
 * Callout derecho: días libres + botones dentro; calendario a ancho completo.
 */
export function FichaReservaAccion({
  clase,
  contexto = "ficha",
  selectedDate,
  children,
}: Props) {
  const esPagina = contexto === "pagina";
  const [mostrar, setMostrar] = useState(Boolean(selectedDate));
  const materia = clase?.nombre ?? "programación";

  // En /reservar: primer paint sin iframe; luego monta Cal (el sticky CTA
  // tapaba «Mostrar calendario» en móvil y parecía que no cargaba).
  useEffect(() => {
    if (!esPagina || selectedDate) return;
    const id = window.setTimeout(() => setMostrar(true), 0);
    return () => window.clearTimeout(id);
  }, [esPagina, selectedDate]);

  return (
    <>
      <SiteAviso
        className="s-ficha-reserva-dias"
        role="status"
        labelledBy="aviso-dias-libres"
      >
        {children}
        <div className="s-cta-row s-ficha-reserva-ctas">
          {!mostrar ? (
            <button
              type="button"
              className="s-btn"
              onClick={() => setMostrar(true)}
            >
              Mostrar calendario
              <span className="sr-only"> de reserva de {materia}</span>
            </button>
          ) : null}
          {!esPagina && clase ? (
            <a href={pathReserva(clase)} className="s-btn-secondary">
              Página de reservas
            </a>
          ) : null}
        </div>
      </SiteAviso>
      {mostrar ? (
        <div className="s-ficha-reserva-cal">
          <CalBooker
            calLink={calLinkReserva(clase)}
            urlFallback={urlReserva(clase)}
            materia={materia}
            asignaturaPrefill={clase?.nombre}
            selectedDate={selectedDate}
            autoStart
            hideIntro
          />
        </div>
      ) : null}
    </>
  );
}
