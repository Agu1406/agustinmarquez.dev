import type { Metadata } from "next";
import { ContactCtaRow } from "../../components/ContactCtaRow";
import { HeroDiagonal } from "../../components/HeroDiagonal";
import { JsonLd } from "../../components/JsonLd";
import { SiteBand } from "../../components/SiteBand";
import { ClasesCatalogoGrid } from "./components/ClasesCatalogoGrid";
import { CLASES_FAQ, CLASES_HUB } from "../../lib/clases";
import { buildPageMetadata, clasesFaqJsonLd } from "../../lib/seo";
import { HERO_IMAGES } from "../../lib/site";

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

      <HeroDiagonal
        labelledBy="titulo-clases"
        image={HERO_IMAGES.clasesHub}
        variant="ficha"
        title={CLASES_HUB.title}
        leads={[CLASES_HUB.description]}
        cta={
          <ContactCtaRow
            primaryHref="#titulo-materias"
            primaryLabel="Ver materias"
            secondaryHref="#faq"
            secondaryLabel="Preguntas frecuentes"
            secondaryExternal={false}
          />
        }
      />

      <ClasesCatalogoGrid />

      <SiteBand id="faq" labelledBy="titulo-faq" className="scroll-mt-16">
        <h2
          id="titulo-faq"
          className="s-band-heading"
        >
          Preguntas frecuentes
        </h2>
        <div className="s-faq mt-6">
          {CLASES_FAQ.map((item) => (
            <details key={item.q} className="s-faq-item">
              <summary className="s-faq-q">{item.q}</summary>
              <p className="s-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </SiteBand>
    </div>
  );
}
