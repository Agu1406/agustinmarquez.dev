import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsultaForm } from "../../../components/ConsultaForm";
import { JsonLd } from "../../../components/JsonLd";
import { PageIntro } from "../../../components/PageIntro";
import { SiteBand } from "../../../components/SiteBand";
import { FichaReserva } from "../components/FichaReserva";
import { JavaAcciones } from "../components/JavaAcciones";
import { JavaParaQuien } from "../components/JavaParaQuien";
import { JavaTemario } from "../components/JavaTemario";
import { TestForm } from "../components/TestForm";
import { CLASES, getClase } from "../../../lib/clases";
import {
  buildPageMetadata,
  claseJsonLd,
  claseSeoDescription,
  claseSeoPath,
  claseSeoTitle,
} from "../../../lib/seo";
import { gruposPorUnidad } from "../../../lib/teoria/grupos";
import { getTemario } from "../../../lib/teoria";
import type { TeoriaEvaluacion, TeoriaTema } from "../../../lib/teoria/types";
import { contarPorTipo, getBanco } from "../../../lib/tests/bancos";
import { unaLinea } from "../../../lib/text";

type Props = { params: Promise<{ asignatura: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return CLASES.map((clase) => ({ asignatura: clase.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura } = await params;
  const clase = getClase(asignatura);
  if (!clase) return {};
  return buildPageMetadata({
    title: claseSeoTitle(clase),
    description: claseSeoDescription(clase),
    path: claseSeoPath(clase.slug),
    absoluteTitle: true,
  });
}

function resumenPorEvaluacion(temas: readonly TeoriaTema[]) {
  const orden: TeoriaEvaluacion[] = ["EV1", "EV2", "EV3"];
  return orden.map((ev) => {
    const deEv = temas.filter((tema) => tema.evaluacion === ev);
    const unidades: string[] = [];
    let minutosTotal = 0;
    for (const tema of deEv) {
      minutosTotal += tema.lecturaMin;
      if (tema.unidad && !unidades.includes(tema.unidad)) {
        unidades.push(tema.unidad);
      }
    }
    return {
      ev,
      count: deEv.length,
      minutosTotal,
      unidades,
    };
  });
}

export default async function ClasePage({ params }: Props) {
  const { asignatura: slug } = await params;
  const clase = getClase(slug);
  if (!clase) notFound();

  const esJava = slug === "java";
  const banco = getBanco(slug);
  const conteo = contarPorTipo(banco);
  const temario = getTemario(slug);
  const temasOrdenados = temario
    ? [...temario.temas].sort((a, b) => a.orden - b.orden)
    : [];
  const grupos = temario ? gruposPorUnidad(temasOrdenados) : [];
  const mapaEv =
    esJava && temario ? resumenPorEvaluacion(temasOrdenados) : [];
  const primerTema = temasOrdenados[0];

  const javaAcciones =
    esJava
      ? [
          ...(primerTema
            ? [
                {
                  icon: "apuntes" as const,
                  title: "Apuntes del temario",
                  text: "Unidades EV1–EV3 con teoría y ejercicios, alineadas con el material de aula.",
                  href: "#temario-java",
                  label: "Ver temario",
                  primary: true,
                },
              ]
            : []),
          ...(banco.length > 0
            ? [
                {
                  icon: "test" as const,
                  title: "Test de ayuda",
                  text: `${conteo.teoria} de teoría y ${conteo.practica} de práctica. Respuesta múltiple con feedback.`,
                  href: `/clases/${slug}/test?entrada=ayuda`,
                  label: "Hacer test",
                },
                {
                  icon: "examen" as const,
                  title: "Modo examen",
                  text: "Misma batería sin pistas mientras respondes. Útil antes de un control.",
                  href: `/clases/${slug}/test?entrada=examen`,
                  label: "Abrir examen",
                },
              ]
            : []),
          {
            icon: "practica" as const,
            title: "Editor en el navegador",
            text: "Escribe Java con resaltado en el navegador. No ejecuta ni corrige en el servidor.",
            href: `/clases/${slug}/practica`,
            label: "Practicar",
          },
          {
            icon: "consulta" as const,
            title: "Enviar enunciado",
            text: "Consulta o PDF/ZIP del ejercicio (máx. 3 MB). Respuesta por correo.",
            href: "#consulta-java",
            label: "Enviar consulta",
          },
        ]
      : [];

  const crumbs = [
    { label: "Clases", href: "/clases" },
    { label: clase.grupo },
  ] as const;
  const leads = [
    clase.descripcion,
    ...(temario ? [temario.descripcion] : []),
  ];

  if (esJava) {
    return (
      <div className="s-clases-home">
        <JsonLd data={claseJsonLd(clase)} />

        <SiteBand labelledBy="titulo-clase-java">
          <PageIntro
            items={crumbs}
            titleId="titulo-clase-java"
            title={`Clases de ${clase.nombre} online en Madrid`}
            leads={leads}
          />
        </SiteBand>

        <SiteBand dark maxWidth="5xl" as="div">
          <FichaReserva clase={clase} />
        </SiteBand>

        {grupos.length > 0 ? (
          <SiteBand as="div" className="scroll-mt-16">
            <JavaTemario slug={slug} mapaEv={mapaEv} grupos={grupos} />
          </SiteBand>
        ) : null}

        <SiteBand dark as="div">
          <JavaAcciones acciones={javaAcciones} />
        </SiteBand>

        <SiteBand
          as="div"
          innerClassName="flex flex-col gap-12"
        >
          <JavaParaQuien />
          <section
            id="consulta-java"
            aria-labelledby="titulo-consulta-java"
            className="scroll-mt-16"
          >
            <ConsultaForm
              idPrefix="java-consulta"
              asignatura="java"
              headingId="titulo-consulta-java"
            />
          </section>
        </SiteBand>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12">
      <JsonLd data={claseJsonLd(clase)} />

      <PageIntro
        items={crumbs}
        title={`Clases de ${clase.nombre} online en Madrid`}
        leads={leads}
      >
        {temario && banco.length > 0 ? (
          <p className="mt-6 text-lg">
            <Link
              href={`/clases/${slug}/test?entrada=ayuda`}
              className="s-link"
            >
              Test
            </Link>
            <span aria-hidden="true"> · </span>
            <Link
              href={`/clases/${slug}/test?entrada=examen`}
              className="s-link"
            >
              Examen
            </Link>
          </p>
        ) : null}
      </PageIntro>

      <FichaReserva clase={clase} />

      {grupos.map((grupo, grupoIndex) => (
        <section
          key={grupo.titulo}
          aria-labelledby={`titulo-grupo-${grupoIndex}`}
        >
          <h2
            id={`titulo-grupo-${grupoIndex}`}
            className="s-muted s-mono text-sm uppercase tracking-wider"
          >
            {grupo.titulo}
          </h2>
          <ol className="s-line mt-6 border-t">
            {grupo.temas.map((tema) => (
              <li key={tema.slug} className="s-line border-b">
                <Link
                  href={`/clases/${slug}/teoria/${tema.slug}`}
                  className="group grid gap-2 py-6 md:grid-cols-[3rem_1fr_auto] md:items-baseline md:gap-6"
                >
                  <span className="s-muted s-mono text-sm">
                    {String(tema.orden).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-2xl font-medium tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                      {tema.titulo}
                    </span>
                    <span className="s-muted mt-1 block">
                      {unaLinea(tema.resumen)}
                    </span>
                  </span>
                  <span className="s-muted s-mono text-sm">
                    {tema.nivel} · {tema.lecturaMin} min
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}

      {clase.pdf && (
        <section aria-labelledby="titulo-material">
          <h2
            id="titulo-material"
            className="s-muted s-mono text-sm uppercase tracking-wider"
          >
            Material
          </h2>
          <p className="s-muted mt-3 max-w-xl">
            El PDF trae el enunciado y las soluciones. En modo examen no lo
            abras hasta terminar.
          </p>
          <p className="mt-4">
            <a
              href={`/clases/${slug}/${clase.pdf.archivo}`}
              className="s-link text-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {clase.pdf.etiqueta}
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
        </section>
      )}

      {!temario && banco.length > 0 && (
        <section aria-labelledby="titulo-test">
          <h2
            id="titulo-test"
            className="s-muted s-mono text-sm uppercase tracking-wider"
          >
            Test
          </h2>
          <p className="s-muted mt-3 max-w-xl">
            {conteo.teoria} de teoría y {conteo.practica} de práctica. Respuesta
            múltiple.
          </p>
          <TestForm slug={slug} modoInicial="ayuda" />
        </section>
      )}

      {!temario && banco.length === 0 && (
        <p className="s-muted max-w-xl">
          Esta URL ya está reservada. Todavía no hay preguntas publicadas.
        </p>
      )}
    </div>
  );
}
