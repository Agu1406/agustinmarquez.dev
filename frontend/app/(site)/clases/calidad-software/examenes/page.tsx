import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../../../components/PageIntro";
import { SiteBand } from "../../../../components/SiteBand";
import { buildPageMetadata } from "../../../../lib/seo";
import { listarSimulacrosCalidad } from "../../../../lib/teoria/examenesCalidad";

export const metadata: Metadata = buildPageMetadata({
  title: "Simulacros · Calidad del Software",
  description:
    "Tres simulacros escritos de Calidad del Software, con enunciado, hoja pendiente y solución. Material pedagógico, no convocatoria oficial.",
  path: "/clases/calidad-software/examenes",
  index: false,
});

export default function SimulacrosCalidadIndexPage() {
  const packs = listarSimulacrosCalidad();

  return (
    <div className="s-clases-home">
      <SiteBand labelledBy="titulo-simulacros-calidad">
        <PageIntro
          titleId="titulo-simulacros-calidad"
          items={[
            { label: "Clases", href: "/clases" },
            { label: "Calidad del Software", href: "/clases/calidad-software" },
            { label: "Simulacros" },
          ]}
          title="Simulacros de Calidad del Software"
          leads={[
            "Tres simulacros escritos, con enunciado, hoja pendiente y solución. No son convocatorias oficiales ni certificables.",
          ]}
        >
          <p className="mt-6">
            <Link
              href="/clases/calidad-software#practica-calidad-software"
              className="s-link"
            >
              Volver a la ficha
            </Link>
          </p>
        </PageIntro>
      </SiteBand>

      <SiteBand dark labelledBy="titulo-lista-simulacros-calidad">
        <h2 id="titulo-lista-simulacros-calidad" className="s-band-heading">
          Simulacros
        </h2>
        <ul className="mt-8 flex flex-col gap-4">
          {packs.map((pack) => (
            <li key={pack.slug}>
              <Link
                href={`/clases/calidad-software/examenes/${pack.slug}`}
                className="s-link s-text-lead"
              >
                {pack.titulo}
              </Link>
              <p className="s-muted mt-1 s-text-ui">{pack.resumen}</p>
            </li>
          ))}
        </ul>
      </SiteBand>

      <SiteBand labelledBy="titulo-aviso-simulacros-calidad">
        <h2 id="titulo-aviso-simulacros-calidad" className="s-band-heading">
          Uso en clase
        </h2>
        <p className="mx-auto mt-6 max-w-2xl s-text-body">
          Primero se resuelve el enunciado. La hoja pendiente sirve para
          escribir. El diagrama de la pregunta 5 se mira al llegar a esa
          pregunta, no antes.
        </p>
      </SiteBand>
    </div>
  );
}
