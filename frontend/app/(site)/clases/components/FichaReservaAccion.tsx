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
  clase: Pick<Clase, "slug" | "nombre" | "evento">;
  /** Contenido del aviso de días (bare), sin aside propio. */
  children: ReactNode;
};

/**
 * Callout derecho: días libres + botones dentro; calendario a ancho completo.
 */
export function FichaReservaAccion({ clase, children }: Props) {
  const [mostrar, setMostrar] = useState(false);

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
              <span className="sr-only"> de reserva de {clase.nombre}</span>
            </button>
          ) : null}
          <a href={pathReserva(clase)} className="s-btn-secondary">
            Página de reservas
          </a>
        </div>
      </SiteAviso>
      {mostrar ? (
        <div className="s-ficha-reserva-cal">
          <CalBooker
            calLink={calLinkReserva(clase)}
            urlFallback={urlReserva(clase)}
            materia={clase.nombre}
            asignaturaPrefill={clase.nombre}
            autoStart
            hideIntro
          />
        </div>
      ) : null}
    </>
  );
}
