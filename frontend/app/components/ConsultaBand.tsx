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
