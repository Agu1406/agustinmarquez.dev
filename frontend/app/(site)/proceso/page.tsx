import type { Metadata } from "next";
import Link from "next/link";
import { ContactCtaRow } from "../../components/ContactCtaRow";
import { HeroDiagonal } from "../../components/HeroDiagonal";
import { ProcesoStepIcon } from "../../components/ProcesoStepIcon";
import { ProcesoStepList } from "../../components/ProcesoStepList";
import { SiteBand } from "../../components/SiteBand";
import { BRIEFING_PAGE } from "../../lib/briefing";
import { PROCESO_SEO, buildPageMetadata } from "../../lib/seo";
import { HERO_IMAGES, HOME_PROCESO } from "../../lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: PROCESO_SEO.title,
  description: PROCESO_SEO.description,
  path: "/proceso",
});

export default function ProcesoPage() {
  return (
    <div className="s-clases-home">
      <HeroDiagonal
        labelledBy="titulo-proceso-page"
        image={HERO_IMAGES.proceso}
        variant="ficha"
        items={[
          { label: "Inicio", href: "/" },
          { label: "Proceso" },
        ]}
        title={HOME_PROCESO.title}
        leads={[HOME_PROCESO.lead]}
        cta={
          <ContactCtaRow
            primaryHref="/briefing"
            primaryLabel={BRIEFING_PAGE.ctaAbrir}
            primaryInternal
          />
        }
      />

      <SiteBand dark labelledBy="titulo-pasos-proceso">
        <h2
          id="titulo-pasos-proceso"
          className="s-band-heading"
        >
          Pasos
        </h2>
        <ProcesoStepList
          mutedText={false}
          items={HOME_PROCESO.steps.map((step, index) => ({
            key: step.name,
            indexLabel: String(index + 1).padStart(2, "0"),
            title: step.name,
            text: step.text,
            detail: step.detail,
            icon: <ProcesoStepIcon icon={step.icon} />,
          }))}
        />
      </SiteBand>

      <SiteBand labelledBy="titulo-proceso-contacto">
        <h2
          id="titulo-proceso-contacto"
          className="s-band-heading"
        >
          Empezar
        </h2>
        <p className="s-muted s-text-lead mt-4 leading-relaxed">
          Empieza por el{" "}
          <Link href="/briefing" className="s-link">
            briefing
          </Link>
          : negocio, público y lo que debe hacer la web. También puedes usar
          correo o WhatsApp.
        </p>
        <ContactCtaRow
          className="mt-8"
          primaryHref="/briefing"
          primaryLabel={BRIEFING_PAGE.ctaAbrir}
          primaryInternal
        />
      </SiteBand>
    </div>
  );
}
