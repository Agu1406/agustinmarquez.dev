import Link from "next/link";
import { SiteAviso } from "../../../components/SiteAviso";
import { RESERVA_POLITICA, type Clase } from "../../../lib/clases";
import { SITE } from "../../../lib/site";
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
        <SiteAviso
          chrome="ventana"
          className="s-ficha-reserva-info"
          titleId="titulo-como-reservar"
          title="Cómo reservar"
        >
          <p>
            Cada domingo se actualizan los días con más disponibilidad. En la
            lista de la derecha eliges uno de esos días con facilidad, o abres
            el calendario y marcas el hueco que mejor te venga.
          </p>
          <p>
            Puedes hacer tantas reservas como necesites.{" "}
            {RESERVA_POLITICA.medianoche} Si es urgente, escríbeme por{" "}
            <a
              href={SITE.whatsappUrl}
              className="s-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
              <span className="sr-only">
                {" "}
                ({SITE.phoneDisplay}, se abre en una pestaña nueva)
              </span>
            </a>
            .
          </p>
          <p>
            Al reservar aceptas la{" "}
            <Link href="/privacidad" className="s-link">
              política de privacidad
            </Link>{" "}
            y la de{" "}
            <Link href="/cookies" className="s-link">
              cookies
            </Link>
            .
          </p>
        </SiteAviso>

        <FichaReservaAccion clase={clase}>
          <DiasLibresAviso asignaturaSlug={clase.slug} compact bare />
        </FichaReservaAccion>
      </div>
    </section>
  );
}
