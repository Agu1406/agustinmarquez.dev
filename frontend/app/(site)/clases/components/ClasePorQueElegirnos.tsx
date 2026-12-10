import Link from "next/link";
import {
  ClaseAccionIcon,
  type ClaseAccionIconId,
} from "../../../components/ClaseAccionIcon";
import { SiteAviso } from "../../../components/SiteAviso";
import { SiteBand } from "../../../components/SiteBand";
import { legalLocalidad } from "../../../lib/site";

type Props = {
  nombre: string;
  slug: string;
  dark?: boolean;
};

type Ventaja = {
  icon: ClaseAccionIconId;
  texto: string;
};

/**
 * Motivos de la ficha: split SiteAviso ventajas + fondo, misma altura (paneles oscuros en franja dark).
 *
 * @author Agu1406
 * @since 10/12/2026
 * @version 1.0.0
 */
export function ClasePorQueElegirnos({ nombre, slug, dark = false }: Props) {
  const headingId = `titulo-por-que-${slug}`;
  const ventajasId = `${headingId}-ventajas`;
  const fondoId = `${headingId}-fondo`;
  const testsTexto =
    slug === "java"
      ? "Tests de teoría y práctica, más exámenes prácticos en la propia ficha."
      : "Tests de teoría y práctica con modo ayuda o examen.";

  const sesionTexto =
    slug === "java"
      ? "Sesión compartida en clase: Live Share (VS Code) o Code With Me (IntelliJ)."
      : slug === "python"
        ? "Sesión compartida en clase: Live Share (VS Code) o Code With Me (PyCharm)."
        : "Sesión compartida en clase: Live Share (VS Code o Visual Studio).";

  const ventajas: readonly Ventaja[] = [
    {
      icon: "persona",
      texto:
        "Clases particulares 1 a 1, online en toda España (y presenciales cuando encaja).",
    },
    {
      icon: "apuntes",
      texto: `Temario y apuntes de ${nombre} alineados con el material de aula.`,
    },
    {
      icon: "test",
      texto: testsTexto,
    },
    {
      icon: "live",
      texto: sesionTexto,
    },
    {
      icon: "seguimiento",
      texto:
        "Seguimiento activo del alumno y ejercicios para reforzar los puntos débiles.",
    },
  ];

  return (
    <SiteBand
      id={`por-que-${slug}`}
      labelledBy={headingId}
      dark={dark}
      maxWidth="5xl"
      className="scroll-mt-16"
    >
      <h2 id={headingId} className="s-band-heading">
        ¿Por qué elegirnos?
      </h2>

      <div className="s-clase-por-que-split mt-8">
        <SiteAviso
          className="s-clase-por-que-ventajas"
          titleId={ventajasId}
          title="Ventajas"
        >
          <ul className="s-clase-por-que-lista">
            {ventajas.map((item) => (
              <li key={item.texto} className="s-clase-por-que-item">
                <ClaseAccionIcon icon={item.icon} />
                <p className="s-muted m-0 text-base leading-relaxed">
                  {item.texto}
                </p>
              </li>
            ))}
          </ul>
        </SiteAviso>

        <SiteAviso
          className="s-clase-por-que-fondo"
          titleId={fondoId}
          title="Quién imparte"
        >
          <div className="s-clase-por-que-fondo-cuerpo">
            <p className="m-0 text-base leading-relaxed">
              Llevo más de 5 años dando clase. Cursé DAW, DAM e Ingeniería
              Industrial y trabajo desde {legalLocalidad()}: diseño y programo
              webs de cliente y enseño lenguajes de programación, entre ellos{" "}
              {nombre}. Ese doble pie (aula y proyectos reales) marca cómo
              explico: con ejemplos que se usan de verdad, no solo teoría suelta.
            </p>
            <p className="m-0 text-base leading-relaxed">
              Adapto el ritmo a quien llega: desde cero, con examen o entrega
              encima, o retomando lo que ya se trabó. No paso de tema hasta que
              encaje; si hace falta, lo desarmamos otra vez. El criterio es
              claro: avanzar cuando el alumno puede sostenerlo solo, no cuando el
              temario «toca».
            </p>
            <div className="s-cta-row s-clase-por-que-fondo-ctas">
              <Link
                href="/#sobre"
                className="s-btn-secondary s-clase-por-que-fondo-cta"
              >
                <ClaseAccionIcon icon="persona" />
                <span>Sobre mí</span>
              </Link>
              <Link
                href="/contacto"
                className="s-btn s-clase-por-que-fondo-cta"
              >
                <ClaseAccionIcon icon="consulta" />
                <span>Contacto</span>
              </Link>
            </div>
          </div>
        </SiteAviso>
      </div>
    </SiteBand>
  );
}
