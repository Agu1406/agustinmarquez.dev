"use client";

import { useState, type ReactNode } from "react";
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
  /** `ficha` o `pagina`: Cal solo tras clic (o si hay selectedDate). */
  contexto?: "ficha" | "pagina";
  /** Día preseleccionado YYYY-MM-DD. */
  selectedDate?: string;
  /** Contenido del aviso de días (bare), sin aside propio. */
  children: ReactNode;
};

/**
 * Callout derecho: días libres + botones; calendario solo si el usuario lo pide.
 *
 * @author Agu1406
 * @since 04/12/2026
 * @version 1.0.0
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
