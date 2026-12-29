import Link from "next/link";
import {
  ClaseAccionIcon,
  type ClaseAccionIconId,
} from "../../../components/ClaseAccionIcon";
import { SiteAviso } from "../../../components/SiteAviso";

type Accion = {
  icon: ClaseAccionIconId;
  title: string;
  text: string;
  href: string;
  label: string;
  primary?: boolean;
};

type Props = {
  nombre: string;
  headingId: string;
  acciones: readonly Accion[];
};

/**
 * Acceso a tests y exámenes prácticos: split tipo reserva (ventana + callout).
 *
 * @author Agu1406
 * @since 09/12/2026
 * @version 1.0.1
 */
export function ClasePractica({ nombre, headingId, acciones }: Props) {
  if (acciones.length === 0) return null;

  const comoId = `${headingId}-como`;
  const tieneExamenes = acciones.some((a) => a.icon === "examen");
  const tieneTests = acciones.some((a) => a.icon === "test");
  const tituloPractica =
    tieneTests && tieneExamenes
      ? `Exámenes y tests de ${nombre}`
      : tieneExamenes
        ? `Simulacros de ${nombre}`
        : `Tests de ${nombre}`;

  return (
    <div className="s-clase-practica">
      <h2 id={headingId} className="s-band-heading">
        {tituloPractica}
      </h2>

      <div className="s-clase-practica-split mt-6">
        <SiteAviso
          chrome="ventana"
          className="s-clase-practica-info"
          titleId={comoId}
          title="Cómo practicar"
        >
          <p className="font-semibold">
            {tieneTests
              ? `Aquí puedes acceder a los tests de respuesta múltiple de ${nombre}`
              : `Aquí puedes revisar simulacros de ${nombre}`}
            {tieneTests && tieneExamenes
              ? " y descargar o revisar exámenes prácticos de código"
              : ""}
            {". Son recursos pedagógicos gratuitos: no son convocatorias oficiales ni certificables."}
          </p>
          <p>
            {tieneTests
              ? `A la derecha, «Tests de ${nombre}» abre el configurador (modo ayuda o examen, alcance, orden y cronómetro)`
              : "A la derecha, el listado abre el enunciado, la hoja pendiente y la solución"}
            {tieneTests && tieneExamenes
              ? ". «Exámenes prácticos» abre el listado para ver enunciados, plantilla pendiente, solución y descarga"
              : ""}
            {"."}
          </p>
        </SiteAviso>

        <SiteAviso
          className="s-clase-practica-acciones"
          labelledBy={headingId}
        >
          <ul className="s-clase-practica-accion-list">
            {acciones.map((accion, index) => {
              const titleId = `${headingId}-${accion.icon}-${index}`;
              return (
                <li key={accion.href} className="s-clase-practica-accion">
                  <ClaseAccionIcon icon={accion.icon} />
                  <div className="s-clase-practica-accion-body">
                    <h3 id={titleId} className="s-clase-practica-accion-title">
                      {accion.title}
                    </h3>
                    <p className="s-muted mt-2 s-text-ui">
                      {accion.text}
                    </p>
                    <div className="s-cta-row s-clase-practica-accion-cta">
                      <Link
                        href={accion.href}
                        className={
                          accion.primary
                            ? "s-btn s-clase-practica-accion-btn"
                            : "s-btn-secondary s-clase-practica-accion-btn"
                        }
                      >
                        <ClaseAccionIcon icon={accion.icon} />
                        <span>{accion.label}</span>
                      </Link>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </SiteAviso>
      </div>
    </div>
  );
}
