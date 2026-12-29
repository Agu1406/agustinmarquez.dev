import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConsultaBand } from "../../../components/ConsultaBand";
import { ContactCtaRow } from "../../../components/ContactCtaRow";
import { HeroDiagonal } from "../../../components/HeroDiagonal";
import { IndexedLinkList } from "../../../components/IndexedLinkList";
import { JsonLd } from "../../../components/JsonLd";
import { SiteBand } from "../../../components/SiteBand";
import { ClaseEntorno } from "../components/ClaseEntorno";
import { ClaseParaQuien } from "../components/ClaseParaQuien";
import { ClasePorQueElegirnos } from "../components/ClasePorQueElegirnos";
import { ClasePractica } from "../components/ClasePractica";
import { ClaseTemario } from "../components/ClaseTemario";
import { FichaReserva } from "../components/FichaReserva";
import { getClaseEntorno } from "../../../lib/claseEntorno";
import { CLASES, getClase, pathReserva } from "../../../lib/clases";
import {
  buildPageMetadata,
  claseJsonLd,
  claseSeoDescription,
  claseSeoPath,
  claseSeoTitle,
} from "../../../lib/seo";
import {
  HERO_IMAGES,
  JAVA_HERO_IMAGE,
  JAVA_PARA_QUIEN_IMAGE,
} from "../../../lib/site";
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

  const banco = getBanco(slug);
  const conteo = contarPorTipo(banco);
  const temario = getTemario(slug);
  const temasOrdenados = temario
    ? [...temario.temas].sort((a, b) => a.orden - b.orden)
    : [];
  const grupos = temario ? gruposPorUnidad(temasOrdenados) : [];
  const flagship = Boolean(temario?.evaluaciones);
  const mapaEv = flagship ? resumenPorEvaluacion(temasOrdenados) : [];
  const totalPreguntas = conteo.teoria + conteo.practica;
  const practicaAcciones = [
    ...(banco.length > 0
      ? [
          {
            icon: "test" as const,
            title: `Tests de ${clase.nombre}`,
            text: `${totalPreguntas} preguntas de teoría y código. Entra al configurador, elige modo ayuda o examen, alcance, orden y cronómetro.`,
            href: `/clases/${slug}/test`,
            label: `Tests de ${clase.nombre}`,
            primary: true,
          },
        ]
      : []),
    ...(slug === "java" || slug === "python"
      ? [
          {
            icon: "examen" as const,
            title: "Exámenes prácticos",
            text: "Abre enunciados de examen de código, mira la plantilla pendiente y la solución en Monaco, y descarga los ficheros para practicar en local.",
            href: `/clases/${slug}/examenes`,
            label: "Exámenes prácticos",
          },
        ]
      : []),
    ...(slug === "calidad-software"
      ? [
          {
            icon: "examen" as const,
            title: "Simulacros escritos",
            text: "Tres simulacros del examen, con enunciado, hoja pendiente y solución. No son convocatorias oficiales.",
            href: "/clases/calidad-software/examenes",
            label: "Simulacros escritos",
            primary: true,
          },
        ]
      : []),
  ];
  const practicaHeadingId = `titulo-practica-${slug}`;
  const entorno = getClaseEntorno(slug);
  const entornoHeadingId = `titulo-entorno-${slug}`;
  const hasContentBand =
    !flagship &&
    (grupos.length > 0 ||
      Boolean(clase.pdf) ||
      (!temario && banco.length === 0));
  /* Tras práctica/contenido claros → oscura; tras reserva/temas oscuros → clara. */
  const entornoDark =
    practicaAcciones.length > 0 || (!flagship && hasContentBand);
  /* Java tiene fotos propias; resto de fichas (cpp, python, …) usan el hero compartido. */
  const heroImage = slug === "java" ? JAVA_HERO_IMAGE : HERO_IMAGES.claseFicha;
  const paraQuienImage =
    slug === "java" ? JAVA_PARA_QUIEN_IMAGE : HERO_IMAGES.claseFicha;

  const crumbs = [
    { label: "Clases", href: "/clases" },
    { label: clase.nombre },
  ] as const;
  const heroLeads = [clase.descripcion];

  const secondaryHref = flagship
    ? `#temario-${slug}`
    : banco.length > 0 || slug === "calidad-software"
      ? `#practica-${slug}`
      : grupos.length > 0
        ? `/clases/${slug}/teoria/${temasOrdenados[0]?.slug ?? ""}`
        : "/clases#titulo-materias";
  const secondaryLabel = flagship
    ? "Ver temario"
    : banco.length > 0
      ? "Ver tests"
      : slug === "calidad-software"
        ? "Ver simulacros"
        : grupos.length > 0
          ? "Ver apuntes"
          : "Ver materias";

  return (
    <div className="s-clases-home">
      <JsonLd data={claseJsonLd(clase)} />

      <HeroDiagonal
        labelledBy={`titulo-clase-${slug}`}
        image={heroImage}
        variant="ficha"
        items={crumbs}
        title={claseSeoTitle(clase)}
        leads={heroLeads}
        cta={
          <ContactCtaRow
            primaryHref={pathReserva(clase)}
            primaryLabel="Reservar hora"
            primaryInternal
            secondaryHref={secondaryHref}
            secondaryLabel={secondaryLabel}
            secondaryInternal={secondaryHref.startsWith("#") || secondaryHref.startsWith("/")}
            secondaryExternal={false}
          />
        }
      />

      <SiteBand dark maxWidth="5xl">
        <FichaReserva clase={clase} />
      </SiteBand>

      {flagship && temario?.evaluaciones ? (
        <ClaseTemario
          slug={slug}
          nombre={clase.nombre}
          mapaEv={mapaEv}
          grupos={grupos}
          evaluaciones={temario.evaluaciones}
          alcanceLead={temario.alcanceLead}
          alcanceTitulo={temario.alcanceTitulo}
        />
      ) : null}

      {flagship ? (
        <ClasePorQueElegirnos nombre={clase.nombre} slug={slug} />
      ) : null}

      {flagship ? (
        <ClaseParaQuien
          nombre={clase.nombre}
          slug={slug}
          image={paraQuienImage}
          dark
          lead={`Profesor particular de programación ${clase.nombre}, clases online desde Madrid (España), abiertas a público de todas las edades. Especialmente pensadas para ciclos DAM, DAW, SMR y ASIR, y para grados universitarios donde se imparte ${clase.nombre}: Ingeniería Informática, Ingeniería del Software, Ingeniería de Computadores y Tecnologías de la Información.`}
          bullets={[
            "Apuntes por unidades alineados con el material de aula (EV1–EV3).",
            "Tests de teoría y práctica, con modo examen.",
          ]}
        />
      ) : null}

      {!flagship &&
        (grupos.length > 0 || clase.pdf || (!temario && banco.length === 0)) ? (
        <SiteBand>
          <div className="flex flex-col gap-12">
            {grupos.map((grupo, grupoIndex) => (
              <section
                key={grupo.titulo}
                aria-labelledby={`titulo-grupo-${grupoIndex}`}
              >
                <h2
                  id={`titulo-grupo-${grupoIndex}`}
                  className="s-muted s-mono s-text-ui uppercase tracking-wider"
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
                  className="s-muted s-mono s-text-ui uppercase tracking-wider"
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
                    className="s-link s-text-lead"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {clase.pdf.etiqueta}
                    <span className="sr-only">
                      {" "}
                      (se abre en una pestaña nueva)
                    </span>
                  </a>
                </p>
              </section>
            )}

            {!temario && banco.length === 0 && (
              <p className="s-muted max-w-xl">
                Esta URL ya está reservada. Todavía no hay preguntas publicadas.
              </p>
            )}
          </div>
        </SiteBand>
      ) : null}

      {practicaAcciones.length > 0 ? (
        <SiteBand
          id={`practica-${slug}`}
          labelledBy={practicaHeadingId}
          className="scroll-mt-16"
        >
          <ClasePractica
            nombre={clase.nombre}
            headingId={practicaHeadingId}
            acciones={practicaAcciones}
          />
        </SiteBand>
      ) : null}

      {entorno ? (
        <SiteBand
          id={`entorno-${slug}`}
          labelledBy={entornoHeadingId}
          dark={entornoDark}
          className="scroll-mt-16"
        >
          <ClaseEntorno entorno={entorno} headingId={entornoHeadingId} />
        </SiteBand>
      ) : null}

      {flagship ? (
        <ConsultaBand
          id={`consulta-${slug}`}
          headingId={`titulo-consulta-${slug}`}
          idPrefix={`${slug}-consulta`}
          asignatura={slug}
          atajos="clase"
        />
      ) : null}
    </div>
  );
}
