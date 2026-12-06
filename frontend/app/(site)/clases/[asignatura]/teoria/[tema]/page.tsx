import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "../../../../../components/PageIntro";
import { ProgresoTemaEfecto } from "../../../components/ProgresoTemaEfecto";
import { TemarioLateral } from "../../../components/TemarioLateral";
import TeoriaRenderer from "../../../components/TeoriaRenderer";
import { getClase } from "../../../../../lib/clases";
import {
  buildPageMetadata,
  teoriaTemaSeoDescription,
} from "../../../../../lib/seo";
import { getBanco } from "../../../../../lib/tests/bancos";
import { allTemaParams, getTemario, getTema } from "../../../../../lib/teoria";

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

  return (
    <div>
      <details className="s-rail-movil md:hidden">
        <summary>Temario de {clase.nombre}</summary>
        <TemarioLateral
          slug={slug}
          temas={ordenados}
          actual={tema.slug}
          hayTest={hayTest}
        />
      </details>
      <div className="md:grid md:grid-cols-[16rem_minmax(0,1fr)] md:items-start md:gap-10">
        <aside className="s-rail hidden md:block">
          <TemarioLateral
            slug={slug}
            temas={ordenados}
            actual={tema.slug}
            hayTest={hayTest}
          />
        </aside>
        <article className="flex min-w-0 flex-col gap-10">
      <header>
        <PageIntro
          items={[
            { label: "Clases", href: "/clases" },
            { label: clase.nombre, href: `/clases/${slug}` },
            { label: "Apuntes", href: `/clases/${slug}/teoria` },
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
        {slug === "java" ? (
          <ProgresoTemaEfecto
            temaSlug={tema.slug}
            temaTitulo={tema.titulo}
          />
        ) : null}
      </header>

      <TeoriaRenderer bloques={tema.bloques} />

      <nav
        className="s-teoria-nav s-line flex flex-col gap-4 border-t pt-8 md:flex-row md:justify-between"
        aria-label="Temas anterior y siguiente"
      >
        {anterior ? (
          <Link href={`/clases/${slug}/teoria/${anterior.slug}`} className="s-link">
            ← {anterior.titulo}
          </Link>
        ) : (
          <span />
        )}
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
      </nav>
        </article>
      </div>
    </div>
  );
}
