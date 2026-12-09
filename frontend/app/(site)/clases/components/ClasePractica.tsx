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
 * Acceso a test y modo examen: dos ventanas simétricas (mismo chrome que reserva).
 */
export function ClasePractica({ nombre, headingId, acciones }: Props) {
  if (acciones.length === 0) return null;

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
      <ul className="s-clase-practica-list">
        {acciones.map((accion, index) => {
          const titleId = `${headingId}-${accion.icon}-${index}`;
          return (
            <li key={accion.href} className="s-clase-practica-item">
              <SiteAviso
                chrome="ventana"
                className="s-clase-practica-ventana"
                titleId={titleId}
                title={accion.title}
              >
                <div className="s-clase-practica-cuerpo">
                  <div className="s-clase-practica-mensaje">
                    <ClaseAccionIcon icon={accion.icon} />
                    <p>{accion.text}</p>
                  </div>
                  <div className="s-cta-row s-clase-practica-cta">
                    <Link
                      href={accion.href}
                      className={accion.primary ? "s-btn" : "s-btn-secondary"}
                    >
                      {accion.label}
                    </Link>
                  </div>
                </div>
              </SiteAviso>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
