import Link from "next/link";
import { pathReserva, type Clase } from "../../../lib/clases";
import { DiasLibresAviso } from "./DiasLibresAviso";
import { ReservaClase } from "./ReservaClase";

type Props = {
  clase: Clase;
};

/**
 * Reservar en ficha Java: móvil en columna; desktop acción | explicaciones.
 */
export function JavaReserva({ clase }: Props) {
  return (
    <section aria-labelledby="titulo-reserva">
      <h2
        id="titulo-reserva"
        className="s-muted s-mono text-sm uppercase tracking-wider"
      >
        Reservar clase
      </h2>
      <div className="s-java-reserva mt-6">
        <div className="s-java-reserva-accion">
          <DiasLibresAviso asignaturaSlug={clase.slug} compact />
          <ReservaClase clase={clase} compact />
        </div>
        <aside
          className="s-java-reserva-info"
          aria-labelledby="titulo-reserva-info"
        >
          <h3
            id="titulo-reserva-info"
            className="s-muted s-mono text-sm uppercase tracking-wider font-normal"
          >
            Cómo reservar
          </h3>
          <div className="s-java-reserva-info-body s-muted mt-4 space-y-4 text-base leading-relaxed">
            <p>
              Los «días con más huecos» son fechas próximas en las que suelo
              tener más horas libres. Pulsa uno para abrir el calendario en ese
              día y elegir la hora.
            </p>
            <p>
              Si no te encajan, mira el resto de días en el calendario de esta
              página o en la{" "}
              <Link href={pathReserva(clase)} className="s-link">
                página de reserva
              </Link>{" "}
              (misma web, vista mensual a pantalla completa).
            </p>
            <p>
              La reserva se confirma en Cal.com. Lo ya quedado por WhatsApp u
              otro canal no se cancela al usar el calendario.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
