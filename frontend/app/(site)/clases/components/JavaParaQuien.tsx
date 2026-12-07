import Link from "next/link";
import { HomePanel } from "../../../components/HomePanel";
import { JAVA_PARA_QUIEN_IMAGE } from "../../../lib/site";

/**
 * Bloque «Para quién» de la ficha Java (split texto | imagen).
 */
export function JavaParaQuien() {
  return (
    <HomePanel
      dark
      labelledBy="titulo-para-quien-java"
      image={JAVA_PARA_QUIEN_IMAGE}
    >
      <h2 id="titulo-para-quien-java" className="s-band-heading">
        Para quién son las clases de Java
      </h2>
      <p className="s-muted mt-3 max-w-xl text-lg leading-relaxed">
        Clases particulares online desde Madrid (España), abiertas a público de
        todas las edades. Especialmente pensadas para ciclos DAM, DAW, SMR y
        ASIR, y para grados universitarios donde se imparte Java: Ingeniería
        Informática, Ingeniería del Software, Ingeniería de Computadores y
        Tecnologías de la Información.
      </p>
      <ul className="s-muted mt-4 max-w-xl list-disc space-y-2 pl-5 text-base leading-relaxed">
        <li>
          Apuntes por unidades alineados con el material de aula (EV1–EV3).
        </li>
        <li>Tests de teoría y práctica, con modo examen.</li>
        <li>
          Reserva de hora en esta misma página o desde{" "}
          <Link href="/clases/reservar?asignatura=java" className="s-link">
            Reservar
          </Link>
          .
        </li>
      </ul>
    </HomePanel>
  );
}
