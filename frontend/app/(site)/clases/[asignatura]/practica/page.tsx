import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "../../../../components/PageIntro";
import { SiteAviso } from "../../../../components/SiteAviso";
import { getClase } from "../../../../lib/clases";
import { buildPageMetadata } from "../../../../lib/seo";
import { PracticaMonacoEditor } from "../../components/PracticaMonacoEditor";
import { extensionLabel, monacoLangFromAsignatura } from "../../components/monacoLang";

type Props = { params: Promise<{ asignatura: string }> };

const SLUGS_PRACTICA = ["java", "cpp", "python"] as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return SLUGS_PRACTICA.map((asignatura) => ({ asignatura }));
}

function esSlugPractica(
  slug: string,
): slug is (typeof SLUGS_PRACTICA)[number] {
  return (SLUGS_PRACTICA as readonly string[]).includes(slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura } = await params;
  const clase = getClase(asignatura);
  if (!clase || !esSlugPractica(asignatura)) return {};
  const ext = extensionLabel(monacoLangFromAsignatura(asignatura));
  return buildPageMetadata({
    title: `Practicar ${clase.nombre} en el editor`,
    description: `Escribe ${clase.nombre} en el navegador (resaltado de sintaxis). Copia o descarga el archivo ${ext} para probarlo en tu entorno.`,
    path: `/clases/${asignatura}/practica`,
  });
}

export default async function PracticaPage({ params }: Props) {
  const { asignatura: slug } = await params;
  const clase = getClase(slug);
  if (!clase || !esSlugPractica(slug)) notFound();

  const lang = monacoLangFromAsignatura(slug);
  const ext = extensionLabel(lang);
  const langLabel =
    lang === "cpp" ? "C++" : lang === "python" ? "Python" : "Java";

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
            <span className="s-mono text-base">{ext}</span> y pruébalo en tu IDE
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
          Tiene resaltado de sintaxis {langLabel} (colores, números de línea). No
          marca errores de compilación, no formatea ni refactoriza. Para
          ejecutar, usa tu entorno local.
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
          <PracticaMonacoEditor asignaturaSlug={slug} />
        </div>
      </section>
    </div>
  );
}
