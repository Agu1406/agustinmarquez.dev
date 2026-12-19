import type { Metadata } from "next";
import { BriefingForm } from "../../components/BriefingForm";
import { ContactCtaRow } from "../../components/ContactCtaRow";
import { HeroDiagonal } from "../../components/HeroDiagonal";
import { SiteBand } from "../../components/SiteBand";
import { BRIEFING_PAGE } from "../../lib/briefing";
import { buildPageMetadata } from "../../lib/seo";
import { HERO_IMAGES } from "../../lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: BRIEFING_PAGE.title,
  description: BRIEFING_PAGE.metaDescription,
  path: "/briefing",
});

export default function BriefingPage() {
  return (
    <div className="s-clases-home">
      <HeroDiagonal
        labelledBy="titulo-briefing-page"
        image={HERO_IMAGES.proceso}
        variant="ficha"
        items={[
          { label: "Inicio", href: "/" },
          { label: "Proceso", href: "/proceso" },
          { label: "Briefing" },
        ]}
        title={BRIEFING_PAGE.title}
        leads={[BRIEFING_PAGE.lead]}
        cta={<ContactCtaRow />}
      />

      <SiteBand labelledBy="titulo-briefing-form">
        <h2 id="titulo-briefing-form" className="s-band-heading">
          {BRIEFING_PAGE.bandTitle}
        </h2>
        <p className="s-muted s-text-body mx-auto mt-3 max-w-xl text-center">
          {BRIEFING_PAGE.bandLead}
        </p>
        <div className="s-briefing-form-wrap mt-8">
          <BriefingForm idPrefix="briefing-page" />
        </div>
      </SiteBand>
    </div>
  );
}
