import { RESERVA_POLITICA } from "../../../lib/clases";

/**
 * Aviso de política: revisión de reservas hacia la medianoche (Madrid).
 */
export function AvisoRevisionNocturna() {
  return (
    <aside
      className="s-aviso s-aviso--warn"
      role="status"
      aria-labelledby="aviso-revision-nocturna"
    >
      <p id="aviso-revision-nocturna" className="s-aviso-titulo">
        Mañanas sin reserva previa
      </p>
      <p>{RESERVA_POLITICA.medianoche}</p>
    </aside>
  );
}
