import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../../../components/PageIntro";
import { SiteBand } from "../../../../components/SiteBand";
import { buildPageMetadata } from "../../../../lib/seo";
import { listarExamenesJava } from "../../../../lib/teoria/examenesJava";

export const metadata: Metadata = buildPageMetadata({
  title: "Exámenes escritos · Java",
  description:
    "Enunciados de examen de código Java con plantilla pendiente y solución. Material pedagógico, no convocatoria oficial.",
  path: "/clases/java/examenes",
  index: false,
});

export default function ExamenesJavaIndexPage() {
  const packs = listarExamenesJava();
  const porEv = (["EV1", "EV2", "EV3"] as const).map((ev) => ({
    ev,
    packs: packs.filter((p) => p.ev === ev),
  }));

  return (
    <div className="s-clases-home">
      <SiteBand labelledBy="titulo-examenes-java">
        <PageIntro
          titleId="titulo-examenes-java"
          items={[
            { label: "Clases", href: "/clases" },
            { label: "Java", href: "/clases/java" },
            { label: "Exámenes" },
          ]}
          title="Exámenes escritos de Java"
          leads={[
            "Enunciados de examen de código del material de aula, con plantilla pendiente y solución en el editor. No son convocatorias oficiales ni certificables.",
          ]}
        >
          <p className="mt-6">
            <Link href="/clases/java#practica-java" className="s-link">
              Volver a Exámenes y tests
            </Link>
          </p>
        </PageIntro>
      </SiteBand>

      {porEv.map(({ ev, packs: lista }) =>
        lista.length === 0 ? null : (
          <SiteBand
            key={ev}
            dark={ev === "EV2"}
            labelledBy={`titulo-examenes-${ev.toLowerCase()}`}
            className="scroll-mt-16"
          >
            <h2
              id={`titulo-examenes-${ev.toLowerCase()}`}
              className="s-band-heading"
            >
              {ev}
            </h2>
            <ul className="mt-8 flex flex-col gap-4">
              {lista.map((pack) => (
                <li key={pack.slug}>
                  <Link
                    href={`/clases/java/examenes/${pack.slug}`}
                    className="s-link s-text-lead"
                  >
                    {pack.titulo}
                  </Link>
                  <p className="s-muted mt-1 s-text-ui">
                    {pack.ejercicios.length} ejercicio
                    {pack.ejercicios.length === 1 ? "" : "s"}
                  </p>
                  {pack.enunciadoPdf ? (
                    <p className="mt-1">
                      <a
                        href={`/api/clases/java/examenes/${pack.slug}/pdf`}
                        className="s-link s-text-ui"
                      >
                        Descargar enunciado en PDF
                      </a>
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          </SiteBand>
        ),
      )}
    </div>
  );
}
