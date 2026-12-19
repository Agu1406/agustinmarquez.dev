import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCtaRow } from "../../../../components/ContactCtaRow";
import { HeroDiagonal } from "../../../../components/HeroDiagonal";
import { PageIntro } from "../../../../components/PageIntro";
import { SiteBand } from "../../../../components/SiteBand";
import { TestForm } from "../../components/TestForm";
import { CLASES, getClase } from "../../../../lib/clases";
import { buildPageMetadata } from "../../../../lib/seo";
import { contarPorTipo, filtrarBanco, getBanco } from "../../../../lib/tests/bancos";
import { parseConfig } from "../../../../lib/tests/config";
import { HERO_IMAGES } from "../../../../lib/site";
import TestPlayer from "./TestPlayer";

type Props = {
  params: Promise<{ asignatura: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return CLASES.map((clase) => ({ asignatura: clase.slug }));
}

function uno(valor: string | string[] | undefined): string | undefined {
  if (Array.isArray(valor)) return valor[0];
  return valor;
}

export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const { asignatura } = await params;
  const consulta = await searchParams;
  const clase = getClase(asignatura);
  if (!clase) return {};
  const entradaExamen = uno(consulta.entrada) === "examen";
  const titulo = entradaExamen
    ? `Examen de ${clase.nombre}`
    : `Test de ${clase.nombre}`;
  return buildPageMetadata({
    title: titulo,
    description: `${titulo}. Respuesta múltiple con modo ayuda o examen.`,
    path: `/clases/${asignatura}/test`,
    index: false,
    absoluteTitle: true,
  });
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

    const tituloConfig = entradaExamen
      ? `Examen de ${clase.nombre}`
      : `Test de ${clase.nombre}`;
    const totalBanco = conteo.teoria + conteo.practica;

    return (
      <div className="s-clases-home">
        <HeroDiagonal
          labelledBy="titulo-test-config"
          variant="ficha"
          image={HERO_IMAGES.claseFicha}
          items={testCrumbs}
          title={tituloConfig}
          leads={[
            totalBanco === 1
              ? `1 pregunta en el banco: ${conteo.teoria === 1 ? "teoría" : "práctica"}.`
              : `${totalBanco} preguntas en el banco: ${conteo.teoria} de teoría y ${conteo.practica} de práctica.`,
            "Respuesta múltiple. Elige alcance, modo, orden y cronómetro. Al empezar se abre el jugador en esta misma URL.",
          ]}
          cta={
            <ContactCtaRow
              primaryHref="#titulo-test-form"
              primaryLabel="Configurar"
              primaryInternal
              secondaryHref={`/clases/${slug}`}
              secondaryLabel={`Volver a ${clase.nombre}`}
              secondaryInternal
            />
          }
        />

        <SiteBand
          dark
          labelledBy="titulo-test-form"
          className="scroll-mt-16"
          maxWidth="3xl"
        >
          <h2 id="titulo-test-form" className="s-band-heading">
            Configurar e iniciar
          </h2>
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
