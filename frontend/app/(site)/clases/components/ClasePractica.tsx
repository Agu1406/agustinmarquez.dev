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

  return (
    <div className="s-clase-practica">
      <h2 id={headingId} className="s-band-heading">
        Tests y modo examen de {nombre}
      </h2>

      <div className="s-clase-practica-split mt-6">
        <SiteAviso
          chrome="ventana"
          className="s-clase-practica-info"
          titleId={comoId}
          title="Cómo practicar"
        >
          <p>
            En esta ficha hay tests de respuesta múltiple de {nombre} (teoría y
            código), de acceso gratuito. No son convocatorias oficiales ni
            certificables: solo recursos pedagógicos.
          </p>
          <p className="s-clase-practica-mono s-mono">
            Banco propio · no es examen oficial ni de certificación
          </p>
          <p>
            A la derecha eliges el modo. Con ayuda ves si acertaste y una
            explicación al responder; en modo examen no hay pistas hasta el
            final. En ambos puedes limitar a teoría, práctica o ambas, y usar
            orden y cronómetro.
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
