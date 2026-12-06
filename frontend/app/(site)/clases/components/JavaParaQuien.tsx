import Link from "next/link";
import { LEGAL } from "../../../lib/site";

/**
 * Bloque «Para quién» de la ficha Java.
 */
export function JavaParaQuien() {
  return (
    <section aria-labelledby="titulo-para-quien-java">
      <h2
        id="titulo-para-quien-java"
        className="s-muted s-mono text-sm uppercase tracking-wider"
      >
        Para quién son las clases de Java
      </h2>
      <p className="s-muted mt-3 max-w-xl text-lg leading-relaxed">
        Son clases particulares online impartidas por {LEGAL.titular} desde
        Madrid (España), orientadas a alumnos de Grado Superior y universidad
        que necesitan aprobar prácticas y exámenes de Java.
      </p>
      <ul className="s-muted mt-4 max-w-xl list-disc space-y-2 pl-5 text-base leading-relaxed">
        <li>Apuntes por unidades alineados con el material de aula.</li>
        <li>Tests de teoría y práctica; editor en el navegador.</li>
        <li>
          Reserva de hora en esta misma página o desde{" "}
          <Link href="/clases/reservar?asignatura=java" className="s-link">
            Reservar
          </Link>
          .
        </li>
      </ul>
    </section>
  );
}
