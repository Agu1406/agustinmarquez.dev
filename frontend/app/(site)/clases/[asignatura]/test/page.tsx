import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "../../../../components/PageIntro";
import { SiteBand } from "../../../../components/SiteBand";
import { TestForm } from "../../components/TestForm";
import { CLASES, getClase } from "../../../../lib/clases";
import { buildPageMetadata } from "../../../../lib/seo";
import { contarPorTipo, filtrarBanco, getBanco } from "../../../../lib/tests/bancos";
import { parseConfig } from "../../../../lib/tests/config";
import TestPlayer from "./TestPlayer";

type Props = {
  params: Promise<{ asignatura: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return CLASES.map((clase) => ({ asignatura: clase.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura } = await params;
  const clase = getClase(asignatura);
  if (!clase) return {};
  return buildPageMetadata({
    title: `Test · ${clase.nombre}`,
    description: `Test de ${clase.nombre}.`,
    path: `/clases/${asignatura}/test`,
    index: false,
  });
}

function uno(valor: string | string[] | undefined): string | undefined {
  if (Array.isArray(valor)) return valor[0];
  return valor;
}

export default async function TestPage({ params, searchParams }: Props) {
  const { asignatura: slug } = await params;
  const clase = getClase(slug);
  if (!clase) notFound();

  const consulta = await searchParams;
  const banco = getBanco(slug);
  const conteo = contarPorTipo(banco);
  const entradaExamen = uno(consulta.entrada) === "examen";

  const testCrumbs = [
    { label: "Clases", href: "/clases" },
    { label: clase.nombre, href: `/clases/${slug}` },
    { label: entradaExamen ? "Examen" : "Test" },
  ] as const;

  if (!uno(consulta.modo)) {
    if (banco.length === 0) {
      return (
        <div>
          <PageIntro
            items={testCrumbs}
            title="No hay preguntas publicadas"
            leads={["Esta materia todavía no tiene banco. Vuelve a la ficha."]}
          >
            <p className="mt-6">
              <Link href={`/clases/${slug}`} className="s-link">
                Volver a {clase.nombre}
              </Link>
            </p>
          </PageIntro>
        </div>
      );
    }

    return (
      <div className="s-clases-home">
        <SiteBand labelledBy="titulo-test-config" className="scroll-mt-16">
          <PageIntro
            titleId="titulo-test-config"
            items={testCrumbs}
            title={entradaExamen ? "Examen" : "Test"}
            leads={[
              `${conteo.teoria} de teoría y ${conteo.practica} de práctica. Respuesta múltiple.`,
              "Elige alcance, modo, orden y cronómetro en la franja siguiente. Al empezar se abre el jugador en esta misma URL.",
            ]}
          />
        </SiteBand>

        <SiteBand
          dark
          labelledBy="titulo-test-form"
          className="scroll-mt-16"
          maxWidth="3xl"
        >
          <h2 id="titulo-test-form" className="s-band-heading">
            Configurar e iniciar
          </h2>
          <p className="s-muted mx-auto mt-3 max-w-xl text-center text-base leading-relaxed">
            {conteo.teoria + conteo.practica} preguntas en el banco de{" "}
            {clase.nombre}.
          </p>
          <div className="mx-auto max-w-xl">
            <TestForm
              slug={slug}
              modoInicial={entradaExamen ? "examen" : "ayuda"}
            />
          </div>
        </SiteBand>
      </div>
    );
  }

  const config = parseConfig(consulta);
  const preguntas = filtrarBanco(banco, config.alcance);

  if (preguntas.length === 0) {
    return (
      <div>
        <PageIntro
          items={testCrumbs}
          title="No hay preguntas con ese filtro"
          leads={[
            "Vuelve al formulario y elige otro tipo, o espera a que haya banco para esta materia.",
          ]}
        >
          <p className="mt-6">
            <Link
              href={`/clases/${slug}/test?entrada=${config.modo === "examen" ? "examen" : "ayuda"}`}
              className="s-link"
            >
              Volver al formulario
            </Link>
          </p>
        </PageIntro>
      </div>
    );
  }

  return (
    <TestPlayer
      slug={slug}
      nombre={clase.nombre}
      config={config}
      preguntas={preguntas}
    />
  );
}
