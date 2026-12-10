import Link from "next/link";
import { SiteAviso } from "../../../components/SiteAviso";
import { RESERVA_POLITICA, type Clase } from "../../../lib/clases";
import { SITE } from "../../../lib/site";
import { DiasLibresAviso } from "./DiasLibresAviso";
import { FichaReservaAccion } from "./FichaReservaAccion";

type Props = {
  /** Materia de la ficha o de `/clases/reservar?asignatura=`; si falta, reserva general. */
  clase?: Clase;
  /** `ficha` en `/clases/<slug>`; `pagina` en `/clases/reservar`. */
  contexto?: "ficha" | "pagina";
  /** Día preseleccionado YYYY-MM-DD (query `date`). */
  selectedDate?: string;
  /** Id del H2 (por defecto titulo-reserva). */
  headingId?: string;
};

/**
 * Bloque de reserva compartido: ventana «Cómo reservar» + días + calendario.
 *
 * @author Agu1406
 * @since 04/12/2026
 * @version 1.0.0
 */
export function FichaReserva({
  clase,
  contexto = "ficha",
  selectedDate,
  headingId = "titulo-reserva",
}: Props) {
  const nombre = clase?.nombre ?? "programación";
  const titulo =
    contexto === "pagina"
      ? "Disponibilidad y calendario"
      : `Reservar clase de ${nombre}`;

  return (
    <section aria-labelledby={headingId}>
      <h2 id={headingId} className="s-band-heading">
        {titulo}
      </h2>

      <div className="s-ficha-reserva-split mt-6">
        <SiteAviso
          chrome="ventana"
          className="s-ficha-reserva-info"
          titleId={`${headingId}-como`}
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

        <FichaReservaAccion
          clase={clase}
          contexto={contexto}
          selectedDate={selectedDate}
        >
          <DiasLibresAviso
            asignaturaSlug={clase?.slug}
            compact
            bare
          />
        </FichaReservaAccion>
      </div>
    </section>
  );
}
