import { connection } from "next/server";
import type { ReactNode } from "react";
import { SiteAviso } from "../../../components/SiteAviso";
import { getDiasLibres } from "../../../lib/cal/diasLibres";
import { pathReserva } from "../../../lib/clases";

function formatHoras(horas: number): string {
  return horas % 1 === 0
    ? String(horas)
    : horas.toFixed(1).replace(".", ",");
}

type Props = {
  /** Slug de materia para el enlace a /clases/reservar. */
  asignaturaSlug?: string;
  /**
 *    * Solo título + lista (o mensaje vacío corto).
   * Los textos largos van en el aviso de FichaReserva.
   */
  compact?: boolean;
  /**
 *    * Sin `<aside>` propio: el padre aporta el callout (p. ej. FichaReservaAccion
   * mete los botones dentro).
   */
  bare?: boolean;
};

function wrapAviso(bare: boolean, body: ReactNode) {
  if (bare) return body;
  return (
    <SiteAviso role="status" labelledBy="aviso-dias-libres">
      {body}
    </SiteAviso>
  );
}

/**
 * Aviso de próximos días con más huecos.
 * Cada fecha enlaza a /clases/reservar con esa fecha en el calendario.
 * `connection()` fuerza datos en request (no SSG congelado sin key).
 *
 * @author Agu1406
 * @since 29/11/2026
 * @version 1.0.0
 */
export async function DiasLibresAviso({
  asignaturaSlug,
  compact = false,
  bare = false,
}: Props) {
  await connection();
  const dias = await getDiasLibres();
  const claseRef = asignaturaSlug ? { slug: asignaturaSlug } : undefined;

  if (dias.length === 0) {
    return wrapAviso(
      bare,
      <>
        <p id="aviso-dias-libres" className="s-aviso-titulo">
          Días con más huecos
        </p>
        <p>
          {compact
            ? "Cuando haya fechas próximas con más horas, aparecerán aquí."
            : "Algunos días tengo más horas libres (suelen ser mis días de descanso). Cuando haya fechas próximas, aparecerán aquí."}
        </p>
      </>,
    );
  }

  return wrapAviso(
    bare,
    <>
      <p id="aviso-dias-libres" className="s-aviso-titulo">
        Días con más huecos
      </p>
      {compact ? null : (
        <p>
          Estos días tengo más horas disponibles. Si te viene bien uno, ábrelo
          y elige la hora:
        </p>
      )}
      <ul className="s-aviso-dias">
        {dias.map((d) => (
          <li key={d.date}>
            <a
              href={pathReserva(claseRef, { date: d.date })}
              className="s-aviso-dia"
            >
              <span className="s-aviso-dia-label">{d.label}</span>
              <span className="s-aviso-dia-meta">
                ~{formatHoras(d.horasAprox)} h
              </span>
            </a>
          </li>
        ))}
      </ul>
      {compact ? null : (
        <p className="s-aviso-pie">
          Si no te encajan, mira el resto de días en el calendario.
        </p>
      )}
    </>,
  );
}
