import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "../../components/JsonLd";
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

      <section aria-labelledby="titulo-clases" className="s-band">
        <div className="s-band-inner max-w-3xl">
          <h1
            id="titulo-clases"
            className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl"
          >
            {CLASES_HUB.title}
          </h1>
          <p className="s-muted mt-6 text-lg leading-relaxed">
            {CLASES_HUB.description}
          </p>
          <p className="s-muted mt-4 text-base">
            <a href="#faq" className="s-link">
              Preguntas frecuentes
            </a>
            <span aria-hidden="true"> · </span>
            <a href="#titulo-materias" className="s-link">
              Ver materias
            </a>
          </p>
        </div>
      </section>

      <ClasesCatalogoGrid />

      <section
        id="faq"
        aria-labelledby="titulo-faq"
        className="s-band scroll-mt-16"
      >
        <div className="s-band-inner max-w-3xl">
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
        </div>
      </section>

      <section className="s-band s-band-dark" aria-label="Créditos de marcas">
        <div className="s-band-inner max-w-3xl">
          <p className="s-muted text-sm leading-relaxed">
            Logos: marcas de sus titulares; uso informativo en el catálogo de
            clases. No implica afiliación ni endorsement. Detalle de fuentes en{" "}
            <Link href="/aviso-legal" className="s-link">
              aviso legal
            </Link>{" "}
            y en el archivo DESIGN.md del repositorio.
          </p>
        </div>
      </section>
    </div>
  );
}
