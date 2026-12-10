import { ConsultaForm } from "./ConsultaForm";
import { SiteBand } from "./SiteBand";

type Props = {
  id: string;
  headingId: string;
  idPrefix: string;
  asignatura?: string;
  dark?: boolean;
  title?: string;
  className?: string;
};

/**
 * Franja estándar de formulario: SiteBand + ConsultaForm (sin imagen).
 *
 * @author Agu1406
 * @since 09/12/2026
 * @version 1.0.0
 */
export function ConsultaBand({
  id,
  headingId,
  idPrefix,
  asignatura,
  dark = false,
  title,
  className = "scroll-mt-16",
}: Props) {
  return (
    <SiteBand
      id={id}
      labelledBy={headingId}
      dark={dark}
      className={className}
    >
      <ConsultaForm
        idPrefix={idPrefix}
        asignatura={asignatura}
        headingId={headingId}
        {...(title != null ? { title } : {})}
      />
    </SiteBand>
  );
}
