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
 * Acceso a test y modo examen: split tipo reserva (ventana + callout de acciones).
 */
export function ClasePractica({ nombre, headingId, acciones }: Props) {
  if (acciones.length === 0) return null;

  const comoId = `${headingId}-como`;
  const accionesId = `${headingId}-acciones`;

  return (
    <div className="s-clase-practica">
      <h2 id={headingId} className="s-band-heading">
        Tests y modo examen de {nombre}
      </h2>
      <p className="s-muted mx-auto mt-3 max-w-xl text-center text-base leading-relaxed">
        En esta ficha encuentras exámenes y tests de respuesta múltiple de{" "}
        {nombre} para practicar y afianzar el lenguaje. El acceso es gratuito. No
        son convocatorias oficiales ni certificables: solo recursos pedagógicos.
      </p>
      <p className="s-muted s-mono mx-auto mt-2 max-w-xl text-center text-xs tracking-wider">
        Banco propio · no es examen oficial ni de certificación
      </p>

      <div className="s-clase-practica-split mt-6">
        <SiteAviso
          chrome="ventana"
          className="s-clase-practica-info"
          titleId={comoId}
          title="Cómo practicar"
        >
          <p>
            Elige test de ayuda si quieres feedback al responder, o modo examen
            si prefieres ensayar un control sin pistas hasta el final.
          </p>
          <p>
            En el formulario puedes limitar a solo teoría, solo práctica o
            ambas, y elegir orden y cronómetro. El material es de este sitio: no
            es una convocatoria oficial ni un examen de certificación.
          </p>
        </SiteAviso>

        <SiteAviso
          className="s-clase-practica-acciones"
          titleId={accionesId}
          title="Empezar"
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
                    <p className="s-muted mt-2 text-sm leading-relaxed">
                      {accion.text}
                    </p>
                    <div className="s-cta-row s-clase-practica-accion-cta">
                      <Link
                        href={accion.href}
                        className={
                          accion.primary ? "s-btn" : "s-btn-secondary"
                        }
                      >
                        {accion.label}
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
