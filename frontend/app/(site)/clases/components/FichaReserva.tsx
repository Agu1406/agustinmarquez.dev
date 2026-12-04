import Link from "next/link";
import { RESERVA_POLITICA, type Clase } from "../../../lib/clases";
import { DiasLibresAviso } from "./DiasLibresAviso";
import { FichaReservaAccion } from "./FichaReservaAccion";

type Props = {
  /** Materia de la ficha; Cal y URLs salen de aquí. */
  clase: Clase;
};

/**
 * Reserva en cualquier ficha `/clases/<slug>`.
 * Móvil: columna. Desktop: instrucciones izq. / acciones der.; calendario a ancho completo al abrir.
 */
export function FichaReserva({ clase }: Props) {
  return (
    <section aria-labelledby="titulo-reserva">
      <h2
        id="titulo-reserva"
        className="text-center text-3xl font-bold tracking-tight md:text-4xl"
      >
        Reservar clase de {clase.nombre}
      </h2>

      <div className="s-ficha-reserva-split mt-6">
        <aside
          className="s-aviso s-aviso--info s-ficha-reserva-info"
          aria-labelledby="titulo-como-reservar"
        >
          <p id="titulo-como-reservar" className="s-aviso-titulo">
            Cómo reservar
          </p>
          <p>
            Pulsa un día con más huecos o «Mostrar calendario» y confirma en
            Cal.com.
          </p>
          <p>{RESERVA_POLITICA.medianoche}</p>
          <p>{RESERVA_POLITICA.duracion}</p>
          <p>
            Al reservar aplican la{" "}
            <Link href="/privacidad" className="s-link">
              política de privacidad
            </Link>{" "}
            y la de{" "}
            <Link href="/cookies" className="s-link">
              cookies
            </Link>
            . Si eres menor, que reserve un tutor.
          </p>
        </aside>

        <FichaReservaAccion clase={clase}>
          <DiasLibresAviso asignaturaSlug={clase.slug} compact bare />
        </FichaReservaAccion>
      </div>
    </section>
  );
}
