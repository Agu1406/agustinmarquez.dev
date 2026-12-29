import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "../../../../../components/PageIntro";
import { SiteBand } from "../../../../../components/SiteBand";
import TeoriaRenderer from "../../../components/TeoriaRenderer";
import { buildPageMetadata } from "../../../../../lib/seo";
import {
  getSimulacroCalidad,
  listarSimulacrosCalidad,
} from "../../../../../lib/teoria/examenesCalidad";

type Props = { params: Promise<{ pack: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return listarSimulacrosCalidad().map((pack) => ({ pack: pack.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pack: slug } = await params;
  const simulacro = getSimulacroCalidad(slug);
  if (!simulacro) return {};
  return buildPageMetadata({
    title: `${simulacro.titulo} · Calidad del Software`,
    description: `${simulacro.resumen} Material pedagógico, no convocatoria oficial.`,
    path: `/clases/calidad-software/examenes/${simulacro.slug}`,
    index: false,
  });
}

export default async function SimulacroCalidadPackPage({ params }: Props) {
  const { pack: slug } = await params;
  const simulacro = getSimulacroCalidad(slug);
  if (!simulacro) notFound();

  return (
    <div className="s-clases-home">
      <SiteBand labelledBy="titulo-simulacro-pack">
        <PageIntro
          titleId="titulo-simulacro-pack"
          items={[
            { label: "Clases", href: "/clases" },
            { label: "Calidad del Software", href: "/clases/calidad-software" },
            { label: "Simulacros", href: "/clases/calidad-software/examenes" },
            { label: simulacro.titulo },
          ]}
          title={simulacro.titulo}
          eyebrow="Simulacro escrito"
          leads={[
            "Enunciado, hoja pendiente y solución. No es una convocatoria oficial.",
          ]}
        >
          <p className="mt-6">
            <Link href="/clases/calidad-software/examenes" className="s-link">
              Todos los simulacros
            </Link>
          </p>
        </PageIntro>
      </SiteBand>

      <SiteBand dark labelledBy="titulo-enunciado-simulacro">
        <h2 id="titulo-enunciado-simulacro" className="s-band-heading">
          Enunciado
        </h2>
        <TeoriaRenderer bloques={simulacro.enunciado} />
      </SiteBand>

      <SiteBand labelledBy="titulo-pendiente-simulacro">
        <h2 id="titulo-pendiente-simulacro" className="s-band-heading">
          Hoja pendiente
        </h2>
        <pre className="s-simulacro-pendiente mx-auto mt-6 max-w-2xl">
          {simulacro.pendiente}
        </pre>
      </SiteBand>

      <SiteBand dark labelledBy="titulo-resuelto-simulacro">
        <h2 id="titulo-resuelto-simulacro" className="s-band-heading">
          Solución
        </h2>
        <TeoriaRenderer bloques={simulacro.resuelto} />
      </SiteBand>

      <SiteBand labelledBy="titulo-cierre-simulacro">
        <h2 id="titulo-cierre-simulacro" className="s-band-heading">
          Siguiente
        </h2>
        <p className="mt-6 text-center">
          <Link href="/clases/calidad-software/examenes" className="s-link">
            Volver a los simulacros
          </Link>
        </p>
      </SiteBand>
    </div>
  );
}
