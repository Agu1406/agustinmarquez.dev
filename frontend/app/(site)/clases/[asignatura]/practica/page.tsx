import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getClase } from "../../../../lib/clases";
import { buildPageMetadata } from "../../../../lib/seo";
import { JavaMonacoEditor } from "../../components/JavaMonacoEditor";

type Props = { params: Promise<{ asignatura: string }> };

/** MVP: solo Java. */
const SLUG_PRACTICA = "java";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ asignatura: SLUG_PRACTICA }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura } = await params;
  const clase = getClase(asignatura);
  if (!clase || asignatura !== SLUG_PRACTICA) return {};
  return buildPageMetadata({
    title: `Practicar ${clase.nombre} en el editor`,
    description: `Escribe Java en el navegador (resaltado de sintaxis). Copia o descarga el archivo para probarlo en tu entorno.`,
    path: `/clases/${asignatura}/practica`,
  });
}

export default async function PracticaPage({ params }: Props) {
  const { asignatura: slug } = await params;
  const clase = getClase(slug);
  if (!clase || slug !== SLUG_PRACTICA) notFound();

  return (
    <div className="flex flex-col gap-10">
      <div>
        <p className="s-muted text-sm">
          <Link href="/clases" className="s-link">
            Clases
          </Link>
          <span aria-hidden="true"> / </span>
          <Link href={`/clases/${slug}`} className="s-link">
            {clase.nombre}
          </Link>
          <span aria-hidden="true"> / </span>
          <span>Práctica</span>
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          Practicar {clase.nombre} en el editor
        </h1>
        <p className="s-muted mt-6 max-w-xl text-lg leading-relaxed">
          Escribe en el navegador, copia o descarga el{" "}
          <span className="s-mono text-base">.java</span> y pruébalo en tu IDE
          o en clase. Aquí no se compila ni se ejecuta el código.
        </p>
      </div>

      <aside className="s-aviso" role="status" aria-labelledby="aviso-monaco">
        <p id="aviso-monaco" className="s-aviso-titulo">
          Qué hace este editor
        </p>
        <p>
          Tiene resaltado de sintaxis Java (colores, números de línea). No marca
          errores de compilación, no formatea ni refactoriza: no es el Java
          completo de VS Code. Para ejecutar, usa tu entorno local.
        </p>
      </aside>

      <section aria-labelledby="titulo-editor">
        <h2
          id="titulo-editor"
          className="s-muted s-mono text-sm uppercase tracking-wider"
        >
          Editor
        </h2>
        <div className="mt-4">
          <JavaMonacoEditor />
        </div>
      </section>
    </div>
  );
}
