import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "../../components/JsonLd";
import { PageIntro } from "../../components/PageIntro";
import { SiteBand } from "../../components/SiteBand";
import { ClasesCatalogoGrid } from "./components/ClasesCatalogoGrid";
import { CLASES_FAQ, CLASES_HUB } from "../../lib/clases";
import { buildPageMetadata, clasesFaqJsonLd } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: CLASES_HUB.title,
  description: CLASES_HUB.metaDescription,
  path: "/clases",
  absoluteTitle: true,
});

export default function ClasesIndex() {
  return (
    <div className="s-clases-home">
      <JsonLd data={clasesFaqJsonLd()} />

      <SiteBand labelledBy="titulo-clases">
        <PageIntro
          titleId="titulo-clases"
          title={CLASES_HUB.title}
          leads={[CLASES_HUB.description]}
        >
          <p className="s-muted mt-4 text-base">
            <a href="#faq" className="s-link">
              Preguntas frecuentes
            </a>
            <span aria-hidden="true"> · </span>
            <a href="#titulo-materias" className="s-link">
              Ver materias
            </a>
          </p>
        </PageIntro>
      </SiteBand>

      <ClasesCatalogoGrid />

      <SiteBand id="faq" labelledBy="titulo-faq" className="scroll-mt-16">
        <h2
          id="titulo-faq"
          className="text-3xl font-bold tracking-tight md:text-4xl"
        >
          Preguntas frecuentes
        </h2>
        <div className="s-faq mt-6">
          {CLASES_FAQ.map((item) => (
            <div key={item.q} className="s-faq-item">
              <h3 className="s-faq-q">{item.q}</h3>
              <p className="s-muted">{item.a}</p>
            </div>
          ))}
        </div>
        <p className="s-muted mt-10 text-sm leading-relaxed">
          Pictogramas estilo Simple Icons tintados con la paleta del sitio;
          marcas de sus titulares. Uso informativo en el catálogo. No implica
          afiliación ni endorsement. Detalle en{" "}
          <Link href="/aviso-legal" className="s-link">
            aviso legal
          </Link>{" "}
          y en DESIGN.md.
        </p>
      </SiteBand>
    </div>
  );
}
