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
      <p>
        Reviso las reservas hacia la medianoche (hora de Madrid). Si a esa hora
        no hay ninguna clase por la mañana, puedo usar ese tiempo para dormir o
        para otras cosas. Si quieres una mañana, reserva antes de medianoche el
        día anterior.
      </p>
    </aside>
  );
}
