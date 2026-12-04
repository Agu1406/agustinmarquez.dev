import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConsultaForm } from "../../../components/ConsultaForm";
import { JsonLd } from "../../../components/JsonLd";
import { DiasLibresAviso } from "../components/DiasLibresAviso";
import { JavaAcciones } from "../components/JavaAcciones";
import { JavaParaQuien } from "../components/JavaParaQuien";
import { JavaReserva } from "../components/JavaReserva";
import { JavaTemario } from "../components/JavaTemario";
import { ReservaClase } from "../components/ReservaClase";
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

function unaLinea(texto: string): string {
  return texto.replace(/\s+/g, " ").trim();
}

function resumenPorEvaluacion(
  temas: readonly TeoriaTema[],
  grupos: readonly { titulo: string; temas: TeoriaTema[] }[],
) {
  const orden: TeoriaEvaluacion[] = ["EV1", "EV2", "EV3"];
  return orden.map((ev) => {
    const deEv = temas.filter((tema) => tema.evaluacion === ev);
    const grupoIndex = grupos.findIndex(
      (grupo) => grupo.temas[0]?.evaluacion === ev,
    );
    return {
      ev,
      count: deEv.length,
      primerGrupoId:
        grupoIndex >= 0 ? `titulo-grupo-${grupoIndex}` : undefined,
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
    esJava && temario
      ? resumenPorEvaluacion(temasOrdenados, grupos)
      : [];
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

  if (esJava) {
    return (
      <div className="s-clases-home">
        <JsonLd data={claseJsonLd(clase)} />

        <section aria-labelledby="titulo-clase-java" className="s-band">
          <div className="s-band-inner max-w-3xl">
            <p className="s-muted text-sm">
              <Link href="/clases" className="s-link">
                Clases
              </Link>
              <span aria-hidden="true"> / </span>
              <span>{clase.grupo}</span>
            </p>
            <h1
              id="titulo-clase-java"
              className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl"
            >
              Clases de {clase.nombre} online en Madrid
            </h1>
            <p className="s-muted mt-6 max-w-xl text-lg leading-relaxed">
              {clase.descripcion}
            </p>
            {temario ? (
              <p className="s-muted mt-3 max-w-xl text-base leading-relaxed">
                {temario.descripcion}
              </p>
            ) : null}
          </div>
        </section>

        <div className="s-band s-band-dark">
          <div className="s-band-inner max-w-3xl">
            <JavaAcciones acciones={javaAcciones} />
          </div>
        </div>

        <div className="s-band">
          <div className="s-band-inner max-w-3xl">
            <JavaParaQuien />
          </div>
        </div>

        <div className="s-band s-band-dark">
          <div className="s-band-inner max-w-3xl">
            <JavaReserva clase={clase} />
          </div>
        </div>

        {grupos.length > 0 ? (
          <div className="s-band scroll-mt-16">
            <div className="s-band-inner max-w-3xl">
              <JavaTemario slug={slug} mapaEv={mapaEv} grupos={grupos} />
            </div>
          </div>
        ) : null}

        <section
          id="consulta-java"
          aria-labelledby="titulo-consulta-java"
          className="s-band scroll-mt-16"
        >
          <div className="s-band-inner max-w-3xl">
            <ConsultaForm
              idPrefix="java-consulta"
              asignatura="java"
              headingId="titulo-consulta-java"
            />
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-12">
      <JsonLd data={claseJsonLd(clase)} />

      <div>
        <p className="s-muted text-sm">
          <Link href="/clases" className="s-link">
            Clases
          </Link>
          <span aria-hidden="true"> / </span>
          <span>{clase.grupo}</span>
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          Clases de {clase.nombre} online en Madrid
        </h1>
        <p className="s-muted mt-6 max-w-xl text-lg leading-relaxed">
          {clase.descripcion}
        </p>
        {temario ? (
          <p className="s-muted mt-3 max-w-xl text-base leading-relaxed">
            {temario.descripcion}
          </p>
        ) : null}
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
      </div>

      <section aria-labelledby="titulo-reserva">
        <h2
          id="titulo-reserva"
          className="s-muted s-mono text-sm uppercase tracking-wider"
        >
          Reservar clase
        </h2>
        <div className="mt-3">
          <DiasLibresAviso asignaturaSlug={clase.slug} />
          <ReservaClase clase={clase} />
        </div>
      </section>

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
