import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "../../../../../components/PageIntro";
import { ProgresoTemaEfecto } from "../../../components/ProgresoTemaEfecto";
import { TemaMaterial } from "../../../components/TemaMaterial";
import { TemarioRail } from "../../../components/TemarioRail";
import TeoriaRenderer from "../../../components/TeoriaRenderer";
import { getClase } from "../../../../../lib/clases";
import {
  buildPageMetadata,
  teoriaTemaSeoDescription,
} from "../../../../../lib/seo";
import { getBanco } from "../../../../../lib/tests/bancos";
import { allTemaParams, getTemario, getTema } from "../../../../../lib/teoria";
import { getMaterialPaquete } from "../../../../../lib/teoria/materialJava";
import type { TeoriaEvaluacion } from "../../../../../lib/teoria/types";

type Props = { params: Promise<{ asignatura: string; tema: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allTemaParams();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura, tema: temaSlug } = await params;
  const clase = getClase(asignatura);
  const tema = getTema(asignatura, temaSlug);
  if (!clase || !tema) return {};
  return buildPageMetadata({
    title: `${tema.titulo} · ${clase.nombre}`,
    description: teoriaTemaSeoDescription(tema.resumen),
    path: `/clases/${asignatura}/teoria/${temaSlug}`,
    absoluteTitle: true,
  });
}

/** Roadmap Java con EV del tema (EV1 sin query). */
function hrefTemarioJava(evaluacion?: TeoriaEvaluacion): string {
  const query =
    evaluacion && evaluacion !== "EV1" ? `?ev=${evaluacion}` : "";
  return `/clases/java${query}#temas-java`;
}

export default async function TeoriaTemaPage({ params }: Props) {
  const { asignatura: slug, tema: temaSlug } = await params;
  const clase = getClase(slug);
  const temario = getTemario(slug);
  const tema = getTema(slug, temaSlug);
  if (!clase || !temario || !tema) notFound();

  const ordenados = [...temario.temas].sort((a, b) => a.orden - b.orden);
  const indice = ordenados.findIndex((t) => t.slug === temaSlug);
  const anterior = indice > 0 ? ordenados[indice - 1] : null;
  const siguiente =
    indice >= 0 && indice < ordenados.length - 1 ? ordenados[indice + 1] : null;

  const hayTest = getBanco(slug).length > 0;
  const esJava = slug === "java";
  const hrefTemario = esJava ? hrefTemarioJava(tema.evaluacion) : null;
  const hrefApuntes = hrefTemario ?? `/clases/${slug}/teoria`;
  const material =
    esJava ? getMaterialPaquete(tema.slug) : null;

  return (
    <>
      <TemarioRail
        slug={slug}
        temas={ordenados}
        actual={tema.slug}
        hayTest={hayTest}
        hrefMapa={hrefTemario ?? undefined}
      >
        <article className="flex min-w-0 flex-col gap-10">
          <header>
            <PageIntro
              items={[
                { label: "Clases", href: "/clases" },
                { label: clase.nombre, href: `/clases/${slug}` },
                { label: "Apuntes", href: hrefApuntes },
                { label: tema.titulo },
              ]}
              eyebrow={
                <>
                  {tema.evaluacion && tema.unidad
                    ? `${tema.evaluacion} · ${tema.unidad} · `
                    : ""}
                  Tema {String(tema.orden).padStart(2, "0")} · {tema.nivel} ·{" "}
                  {tema.lecturaMin} min lectura
                </>
              }
              title={tema.titulo}
              leads={[tema.resumen]}
            />
            {esJava ? (
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <ProgresoTemaEfecto
                  temaSlug={tema.slug}
                  temaTitulo={tema.titulo}
                />
                {hrefTemario ? (
                  <Link href={hrefTemario} className="s-btn s-btn-secondary">
                    Volver al temario
                  </Link>
                ) : null}
                {material ? (
                  <a href="#material" className="s-link s-mono text-sm">
                    Material del tema
                  </a>
                ) : null}
              </div>
            ) : null}
          </header>

          {material ? null : <TeoriaRenderer bloques={tema.bloques} />}
        </article>
      </TemarioRail>

      {material ? <TemaMaterial paquete={material} /> : null}

      <nav
        className="s-teoria-nav s-band"
        aria-label="Navegación del temario"
      >
        <div className="s-band-inner max-w-3xl flex flex-col gap-4 border-t-0 pt-0 md:flex-row md:items-center md:justify-between">
          {anterior ? (
            <Link
              href={`/clases/${slug}/teoria/${anterior.slug}`}
              className="s-link"
            >
              ← {anterior.titulo}
            </Link>
          ) : (
            <span />
          )}
          {hrefTemario ? (
            <Link href={hrefTemario} className="s-link md:text-center">
              Volver al temario
            </Link>
          ) : null}
          {siguiente ? (
            <Link
              href={`/clases/${slug}/teoria/${siguiente.slug}`}
              className="s-link md:text-right"
            >
              {siguiente.titulo} →
            </Link>
          ) : (
            <Link href={`/clases/${slug}`} className="s-link md:text-right">
              Ficha y test →
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
