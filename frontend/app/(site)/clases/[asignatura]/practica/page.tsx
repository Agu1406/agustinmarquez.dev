import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "../../../../components/PageIntro";
import { SiteAviso } from "../../../../components/SiteAviso";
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
      <PageIntro
        items={[
          { label: "Clases", href: "/clases" },
          { label: clase.nombre, href: `/clases/${slug}` },
          { label: "Práctica" },
        ]}
        title={`Practicar ${clase.nombre} en el editor`}
        leads={[
          <>
            Escribe en el navegador, copia o descarga el{" "}
            <span className="s-mono text-base">.java</span> y pruébalo en tu IDE
            o en clase. Aquí no se compila ni se ejecuta el código.
          </>,
        ]}
      />

      <SiteAviso
        role="status"
        titleId="aviso-monaco"
        title="Qué hace este editor"
      >
        <p>
          Tiene resaltado de sintaxis Java (colores, números de línea). No marca
          errores de compilación, no formatea ni refactoriza: no es el Java
          completo de VS Code. Para ejecutar, usa tu entorno local.
        </p>
      </SiteAviso>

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
