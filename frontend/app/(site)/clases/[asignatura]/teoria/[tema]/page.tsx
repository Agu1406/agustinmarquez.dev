import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "../../../../../components/JsonLd";
import { PageIntro } from "../../../../../components/PageIntro";
import { SiteBand } from "../../../../../components/SiteBand";
import { ProgresoTemaEfecto } from "../../../components/ProgresoTemaEfecto";
import { TemaMaterial } from "../../../components/TemaMaterial";
import { TemarioRail } from "../../../components/TemarioRail";
import TeoriaRenderer from "../../../components/TeoriaRenderer";
import { getClase } from "../../../../../lib/clases";
import {
  buildPageMetadata,
  teoriaTemaJsonLd,
  teoriaTemaSeoDescription,
  teoriaTemaSeoTitle,
} from "../../../../../lib/seo";
import { getBanco } from "../../../../../lib/tests/bancos";
import { allTemaParams, getTemario, getTema } from "../../../../../lib/teoria";
import { getMaterialPaquete } from "../../../../../lib/teoria/material";
import type { TeoriaEvaluacion, TeoriaTema } from "../../../../../lib/teoria/types";

type Props = { params: Promise<{ asignatura: string; tema: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allTemaParams();
}

function resumenUnaLinea(resumen: string): string {
  return resumen.replace(/\s+/g, " ").trim();
}

/** Lead visible: objetivo + entidad materia. */
function leadTema(
  tema: TeoriaTema,
  claseNombre: string,
  flagship: boolean,
): string {
  const objetivo = resumenUnaLinea(tema.resumen).replace(/\.$/, "");
  if (!flagship) return `${objetivo}.`;
  const curso =
    tema.evaluacion && tema.unidad
      ? `${tema.evaluacion}, ${tema.unidad}`
      : tema.evaluacion ?? tema.unidad;
  const contexto = curso
    ? `Apunte de ${claseNombre} del temario (${curso}).`
    : `Apunte de ${claseNombre} del temario.`;
  return `${objetivo}. ${contexto}`;
}

function eyebrowTema(tema: TeoriaTema): string {
  const partes: string[] = [];
  if (tema.evaluacion) partes.push(tema.evaluacion);
  if (tema.unidad) partes.push(tema.unidad);
  partes.push(tema.nivel);
  partes.push(`${tema.lecturaMin} min`);
  return partes.join(" · ");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura, tema: temaSlug } = await params;
  const clase = getClase(asignatura);
  const tema = getTema(asignatura, temaSlug);
  if (!clase || !tema) return {};
  return buildPageMetadata({
    title: teoriaTemaSeoTitle(tema.titulo, clase.nombre),
    description: teoriaTemaSeoDescription(tema.resumen, clase.nombre),
    path: `/clases/${asignatura}/teoria/${temaSlug}`,
    absoluteTitle: true,
  });
}

/** Roadmap con EV del tema (EV1 sin query). */
function hrefTemarioMapa(
  slug: string,
  evaluacion?: TeoriaEvaluacion,
): string {
  const query =
    evaluacion && evaluacion !== "EV1" ? `?ev=${evaluacion}` : "";
  return `/clases/${slug}${query}#temas-${slug}`;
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
  const flagship = Boolean(temario.evaluaciones);
  const hrefTemario = flagship
    ? hrefTemarioMapa(slug, tema.evaluacion)
    : null;
  const hrefApuntes = hrefTemario ?? `/clases/${slug}`;
  const material = getMaterialPaquete(slug, tema.slug);
  const pathTema = `/clases/${slug}/teoria/${temaSlug}`;
  const descriptionSeo = teoriaTemaSeoDescription(tema.resumen, clase.nombre);

  return (
    <>
      <JsonLd
        data={teoriaTemaJsonLd({
          temaTitulo: tema.titulo,
          description: descriptionSeo,
          path: pathTema,
          claseSlug: clase.slug,
          claseNombre: clase.nombre,
        })}
      />
      <TemarioRail
        slug={slug}
        temas={ordenados}
        actual={tema.slug}
        hayTest={hayTest}
        hrefMapa={hrefTemario ?? undefined}
      >
        <SiteBand labelledBy="titulo-tema-apunte" className="scroll-mt-16">
          <div className="s-temario-article">
            <PageIntro
              items={[
                { label: "Clases", href: "/clases" },
                { label: clase.nombre, href: `/clases/${slug}` },
                { label: "Apuntes", href: hrefApuntes },
                { label: tema.titulo },
              ]}
              titleId="titulo-tema-apunte"
              eyebrow={eyebrowTema(tema)}
              title={tema.titulo}
              leads={[leadTema(tema, clase.nombre, flagship)]}
            />
            {flagship ? (
              <div className="s-tema-acciones mt-4">
                {material ? (
                  <a href="#material" className="s-btn">
                    Ir al material
                  </a>
                ) : null}
                {hrefTemario ? (
                  <Link href={hrefTemario} className="s-btn-secondary">
                    Volver al temario
                  </Link>
                ) : null}
                <ProgresoTemaEfecto
                  asignaturaSlug={slug}
                  temaSlug={tema.slug}
                  temaTitulo={tema.titulo}
                />
              </div>
            ) : null}
          </div>
        </SiteBand>

        {material ? (
          <TemaMaterial
            paquete={material}
            asignaturaSlug={slug}
            temaTitulo={tema.titulo}
            contextoUnidad={tema.unidad}
            bandOffset={1}
          />
        ) : (
          <article className="s-temario-article">
            <TeoriaRenderer bloques={tema.bloques} />
          </article>
        )}

        <nav
          className="s-teoria-nav s-band"
          aria-label="Navegación del temario"
        >
          <div className="s-band-inner s-band-inner--5xl flex flex-col gap-4 border-t-0 pt-0 md:flex-row md:items-center md:justify-between">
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
      </TemarioRail>
    </>
  );
}
