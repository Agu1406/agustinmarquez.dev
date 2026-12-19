import Link from "next/link";
import { CONTACTO_COMPANERO, SITE } from "../lib/site";
import { ClaseAccionIcon } from "./ClaseAccionIcon";
import { SiteAviso } from "./SiteAviso";

type Props = {
  titleId?: string;
  className?: string;
  /** Fichas de clase: reserva. Home y /contacto: briefing. */
  atajos?: "negocio" | "clase";
};

/**
 * Panel ventana tinta junto al formulario: motivos con iconos, cierre y CTAs.
 *
 * @author Agu1406
 * @since 12/12/2026
 * @version 1.4.0
 */
export function ConsultaCompanion({
  titleId = "titulo-consulta-companion",
  className = "s-consulta-companion",
  atajos = "negocio",
}: Props) {
  const { primary, secondary } =
    atajos === "clase"
      ? CONTACTO_COMPANERO.atajosClase
      : CONTACTO_COMPANERO.atajos;

  return (
    <SiteAviso
      chrome="ventana"
      className={className}
      titleId={titleId}
      title={CONTACTO_COMPANERO.title}
    >
      <p>{CONTACTO_COMPANERO.intro}</p>

      <ul className="s-consulta-companion-motivos">
        {CONTACTO_COMPANERO.motivos.map((motivo) => (
          <li key={motivo.texto} className="s-consulta-companion-motivo">
            <ClaseAccionIcon icon={motivo.icon} />
            <p className="s-muted m-0 s-text-body">{motivo.texto}</p>
          </li>
        ))}
      </ul>

      <p>
        {CONTACTO_COMPANERO.cierreAntes}{" "}
        <strong>{CONTACTO_COMPANERO.horarioNegrita}</strong>{" "}
        {CONTACTO_COMPANERO.cierreDespues}{" "}
        <a href={`mailto:${SITE.email}`} className="s-link">
          {SITE.email}
        </a>
        .
      </p>

      <div className="s-consulta-companion-btns">
        <Link href={secondary.href} className="s-btn-secondary">
          {secondary.label}
        </Link>
        <Link href={primary.href} className="s-btn">
          {primary.label}
        </Link>
      </div>
    </SiteAviso>
  );
}
