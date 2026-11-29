import { getDiasLibres } from "../../../lib/cal/diasLibres";

function formatHoras(horas: number): string {
  return horas % 1 === 0
    ? String(horas)
    : horas.toFixed(1).replace(".", ",");
}

/**
 * Aviso destacado de próximos días libres / con más horas (Cal.com).
 * Sin CAL_API_KEY o sin datos: mismo bloque, pista genérica (sigue visible).
 */
export async function DiasLibresAviso() {
  const dias = await getDiasLibres();

  if (dias.length === 0) {
    return (
      <aside className="s-aviso" role="status" aria-labelledby="aviso-dias-libres">
        <p id="aviso-dias-libres" className="s-aviso-titulo">
          Días libres (más horas)
        </p>
        <p>
          En el calendario (vista mensual) solo se pueden pulsar los días con
          hueco. Los días libres suelen concentrar más horas: elígelos ahí.
        </p>
      </aside>
    );
  }

  return (
    <aside className="s-aviso" role="status" aria-labelledby="aviso-dias-libres">
      <p id="aviso-dias-libres" className="s-aviso-titulo">
        Días libres (más horas)
      </p>
      <p>Próximas fechas con más huecos disponibles:</p>
      <ul>
        {dias.map((d) => (
          <li key={d.date}>
            {d.label}
            <span className="s-muted"> (~{formatHoras(d.horasAprox)} h)</span>
          </li>
        ))}
      </ul>
      <p className="s-aviso-pie">Elígelos en el calendario de abajo.</p>
    </aside>
  );
}
