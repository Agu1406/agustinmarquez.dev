import type { HTMLAttributes } from "react";
import { ConsultaCompanion } from "./ConsultaCompanion";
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
  maxWidth?: "3xl" | "5xl";
  /** Si false, solo el formulario (sin compañero). Default: split. */
  companion?: boolean;
  /** H2 de franja; si falta, se usa `title`. */
  bandTitle?: string;
  bandLead?: string;
  /** Atajos del compañero: negocio (briefing) o clase (reserva). */
  atajos?: "negocio" | "clase";
} & Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "id">;

/**
 * Franja de formulario: H2 de sección + split form | companion.
 *
 * @author Agu1406
 * @since 09/12/2026
 * @version 1.4.0
 */
export function ConsultaBand({
  id,
  headingId,
  idPrefix,
  asignatura,
  dark = false,
  title = "Formulario de contacto",
  className = "scroll-mt-16",
  maxWidth,
  companion = true,
  bandTitle,
  bandLead,
  atajos = "negocio",
  ...rest
}: Props) {
  const sectionTitle = bandTitle ?? title;

  const form = (
    <ConsultaForm
      idPrefix={idPrefix}
      asignatura={asignatura}
      headingId={`${headingId}-ventana`}
      title={title}
      chrome="ventana"
    />
  );

  return (
    <SiteBand
      id={id}
      labelledBy={headingId}
      dark={dark}
      className={className}
      maxWidth={maxWidth}
      {...rest}
    >
      <h2 id={headingId} className="s-band-heading">
        {sectionTitle}
      </h2>
      {bandLead ? (
        <p className="s-muted s-text-body mx-auto mt-3 max-w-xl text-center">
          {bandLead}
        </p>
      ) : null}
      {companion ? (
        <div className="s-consulta-split mt-8">
          {form}
          <ConsultaCompanion titleId={`${id}-companion`} atajos={atajos} />
        </div>
      ) : (
        form
      )}
    </SiteBand>
  );
}
