import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConsultaForm } from "../../../components/ConsultaForm";
import { ContactCtaRow } from "../../../components/ContactCtaRow";
import { HeroDiagonal } from "../../../components/HeroDiagonal";
import { IndexedLinkList } from "../../../components/IndexedLinkList";
import { JsonLd } from "../../../components/JsonLd";
import { SiteBand } from "../../../components/SiteBand";
import { FichaReserva } from "../components/FichaReserva";
import { JavaAcciones } from "../components/JavaAcciones";
import { JavaParaQuien } from "../components/JavaParaQuien";
import { JavaTemario } from "../components/JavaTemario";
import { TestForm } from "../components/TestForm";
import { CLASES, getClase, pathReserva } from "../../../lib/clases";
import {
  buildPageMetadata,
  claseJsonLd,
  claseSeoDescription,
  claseSeoPath,
  claseSeoTitle,
} from "../../../lib/seo";
import { HERO_IMAGES, JAVA_HERO_IMAGE } from "../../../lib/site";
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
        ]
      : [];

  const crumbs = [
    { label: "Clases", href: "/clases" },
    { label: clase.grupo },
  ] as const;
  /** Un solo lead en el hero (tipografía/caja fijas); temario va en franjas. */
  const heroLeads = [clase.descripcion];

  if (esJava) {
    return (
      <div className="s-clases-home">
        <JsonLd data={claseJsonLd(clase)} />

        <HeroDiagonal
          labelledBy="titulo-clase-java"
          image={JAVA_HERO_IMAGE}
          variant="ficha"
          items={crumbs}
          title={`Clases de ${clase.nombre} online en Madrid`}
          leads={heroLeads}
          cta={
            <ContactCtaRow
              primaryHref={pathReserva(clase)}
              primaryLabel="Reservar"
              primaryInternal
              secondaryHref="#temario-java"
              secondaryLabel="Ver temario"
              secondaryExternal={false}
            />
          }
        />

        <SiteBand dark maxWidth="5xl">
          <FichaReserva clase={clase} />
        </SiteBand>

        {grupos.length > 0 ? (
          <JavaTemario slug={slug} mapaEv={mapaEv} grupos={grupos} />
        ) : null}

        <SiteBand labelledBy="titulo-java-acciones">
          <JavaAcciones acciones={javaAcciones} />
        </SiteBand>

        <JavaParaQuien />

        <SiteBand
          id="consulta-java"
          labelledBy="titulo-consulta-java"
          className="scroll-mt-16"
        >
          <ConsultaForm
            idPrefix="java-consulta"
            asignatura="java"
            headingId="titulo-consulta-java"
          />
        </SiteBand>
      </div>
    );
  }

  return (
    <div className="s-clases-home">
      <JsonLd data={claseJsonLd(clase)} />

      <HeroDiagonal
        labelledBy="titulo-clase"
        image={HERO_IMAGES.claseFicha}
        variant="ficha"
        items={crumbs}
        title={`Clases de ${clase.nombre} online en Madrid`}
        leads={heroLeads}
        cta={
          banco.length > 0 ? (
            <ContactCtaRow
              primaryHref={pathReserva(clase)}
              primaryLabel="Reservar"
              primaryInternal
              secondaryHref={`/clases/${slug}/test?entrada=ayuda`}
              secondaryLabel="Hacer test"
              secondaryInternal
              secondaryExternal={false}
            />
          ) : (
            <ContactCtaRow
              primaryHref={pathReserva(clase)}
              primaryLabel="Reservar"
              primaryInternal
              secondaryHref="/clases#titulo-materias"
              secondaryLabel="Ver materias"
              secondaryInternal
              secondaryExternal={false}
            />
          )
        }
      />

      <SiteBand dark maxWidth="5xl">
        <FichaReserva clase={clase} />
      </SiteBand>

      <SiteBand>
        <div className="flex flex-col gap-12">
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
              <IndexedLinkList
                items={grupo.temas.map((tema) => ({
                  key: tema.slug,
                  href: `/clases/${slug}/teoria/${tema.slug}`,
                  indexLabel: String(tema.orden).padStart(2, "0"),
                  title: tema.titulo,
                  subtitle: unaLinea(tema.resumen),
                  meta: `${tema.nivel} · ${tema.lecturaMin} min`,
                }))}
              />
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
                {conteo.teoria} de teoría y {conteo.practica} de práctica.
                Respuesta múltiple.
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
      </SiteBand>
    </div>
  );
}
