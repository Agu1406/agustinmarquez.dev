"use client";

import {
  calLinkReserva,
  pathReserva,
  urlReserva,
  type Clase,
} from "../../../lib/clases";
import { CalBooker } from "./CalBooker";

type Props = {
  /** Materia de la ficha. */
  clase: Pick<Clase, "slug" | "nombre" | "evento">;
};

/**
 * Reserva en ficha: mismo booker que /clases/reservar (carga bajo clic).
 * Enlace a la página de reserva por si se prefiere pantalla completa.
 */
export function ReservaClase({ clase }: Props) {
  return (
    <div>
      <p className="s-muted mb-6 max-w-xl text-base">
        También puedes abrir la{" "}
        <a href={pathReserva(clase)} className="s-link">
          página de reserva
        </a>{" "}
        (misma web, vista mensual).
      </p>
      <CalBooker
        calLink={calLinkReserva(clase)}
        urlFallback={urlReserva(clase)}
        materia={clase.nombre}
        asignaturaPrefill={clase.nombre}
      />
    </div>
  );
}
