import { SiteAviso } from "../../../components/SiteAviso";
import { RESERVA_POLITICA } from "../../../lib/clases";

/**
 * Aviso de política: revisión de reservas hacia la medianoche (Madrid).
 *
 * @author Agu1406
 * @since 30/11/2026
 * @version 1.0.0
 */
export function AvisoRevisionNocturna() {
  return (
    <SiteAviso
      variant="warn"
      role="status"
      titleId="aviso-revision-nocturna"
      title="Mañanas sin reserva previa"
    >
      <p>{RESERVA_POLITICA.medianoche}</p>
    </SiteAviso>
  );
}
