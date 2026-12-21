import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "../../../../../components/PageIntro";
import { SiteBand } from "../../../../../components/SiteBand";
import { MaterialCodigo } from "../../../components/MaterialCodigo";
import { buildPageMetadata } from "../../../../../lib/seo";
import {
  getExamenPython,
  listarExamenesPython,
} from "../../../../../lib/teoria/examenesPython";

type Props = { params: Promise<{ pack: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return listarExamenesPython().map((p) => ({ pack: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pack: slug } = await params;
  const examen = getExamenPython(slug);
  if (!examen) return {};
  return buildPageMetadata({
    title: `${examen.titulo} · Examen Python`,
    description: `Examen escrito de Python (${examen.ev}): plantilla pendiente y solución. Material pedagógico.`,
    path: `/clases/python/examenes/${examen.slug}`,
    index: false,
  });
}

export default async function ExamenPythonPackPage({ params }: Props) {
  const { pack: slug } = await params;
  const examen = getExamenPython(slug);
  if (!examen) notFound();

  return (
    <div className="s-clases-home">
      <SiteBand labelledBy="titulo-examen-pack">
        <PageIntro
          titleId="titulo-examen-pack"
          items={[
            { label: "Clases", href: "/clases" },
            { label: "Python", href: "/clases/python" },
            { label: "Exámenes", href: "/clases/python/examenes" },
            { label: examen.titulo },
          ]}
          title={examen.titulo}
          eyebrow={`${examen.ev} · examen escrito`}
          leads={[
            "Plantilla pendiente y solución en el editor. Descarga desde la barra de Monaco. No es una convocatoria oficial.",
          ]}
        >
          <p className="mt-6 flex flex-col gap-2">
            <Link href="/clases/python/examenes" className="s-link">
              Todos los exámenes
            </Link>
            {examen.enunciadoPdf ? (
              <a
                href={`/api/clases/python/examenes/${examen.slug}/pdf`}
                className="s-link"
              >
                Descargar enunciado en PDF
              </a>
            ) : null}
          </p>
        </PageIntro>
      </SiteBand>

      {examen.enunciado ? (
        <SiteBand dark labelledBy="titulo-enunciado-examen">
          <h2 id="titulo-enunciado-examen" className="s-band-heading">
            Enunciado
          </h2>
          <div className="s-examen-enunciado mx-auto mt-6 max-w-2xl whitespace-pre-wrap s-text-body">
            {examen.enunciado}
          </div>
        </SiteBand>
      ) : null}

      <SiteBand
        dark={!examen.enunciado}
        labelledBy="titulo-ejercicios-examen"
        className="scroll-mt-16"
      >
        <h2 id="titulo-ejercicios-examen" className="s-band-heading">
          Ejercicios
        </h2>
        <div className="mt-8 flex flex-col gap-12">
          {examen.ejercicios.map((ej, index) => (
            <section
              key={ej.id}
              aria-labelledby={`titulo-ej-${ej.id}`}
              className="s-examen-ejercicio"
            >
              <h3
                id={`titulo-ej-${ej.id}`}
                className="s-text-subhead font-medium tracking-tight"
              >
                {String(index + 1).padStart(2, "0")} · {ej.titulo}
              </h3>
              <p className="s-muted mt-2 s-text-ui">
                Pendiente: {ej.pendiente.nombre}
                {ej.resuelto ? ` · Solución: ${ej.resuelto.nombre}` : ""}
              </p>
              <div className="mt-4">
                <MaterialCodigo
                  nombre={ej.pendiente.nombre}
                  codigo={ej.pendiente.codigo}
                  resuelto={
                    ej.resuelto
                      ? {
                          nombre: ej.resuelto.nombre,
                          codigo: ej.resuelto.codigo,
                        }
                      : undefined
                  }
                />
              </div>
            </section>
          ))}
        </div>
      </SiteBand>
    </div>
  );
}
