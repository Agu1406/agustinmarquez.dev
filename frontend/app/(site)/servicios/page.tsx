import type { Metadata } from "next";
import Link from "next/link";
import { ContactCtaRow } from "../../components/ContactCtaRow";
import { HeroDiagonal } from "../../components/HeroDiagonal";
import { ProcesoStepList } from "../../components/ProcesoStepList";
import { ServicioStepIcon } from "../../components/ServicioStepIcon";
import { SiteBand } from "../../components/SiteBand";
import { BRIEFING_PAGE } from "../../lib/briefing";
import { SERVICIOS_SEO, buildPageMetadata } from "../../lib/seo";
import {
  HERO_IMAGES,
  SERVICIOS_CATALOGO,
  SERVICIOS_PAGE,
} from "../../lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: SERVICIOS_SEO.title,
  description: SERVICIOS_SEO.description,
  path: "/servicios",
});

export default function ServiciosPage() {
  return (
    <div className="s-clases-home">
      <HeroDiagonal
        labelledBy="titulo-servicios-page"
        image={HERO_IMAGES.proceso}
        variant="ficha"
        items={[
          { label: "Inicio", href: "/" },
          { label: "Servicios" },
        ]}
        title={SERVICIOS_PAGE.title}
        leads={[SERVICIOS_PAGE.lead]}
        cta={
          <ContactCtaRow
            primaryHref="/briefing"
            primaryLabel={BRIEFING_PAGE.ctaAbrir}
            primaryInternal
          />
        }
      />

      <SiteBand dark labelledBy="titulo-catalogo-servicios">
        <h2 id="titulo-catalogo-servicios" className="s-band-heading">
          Catálogo
        </h2>
        <ProcesoStepList
          titleAs="h3"
          mutedText={false}
          items={SERVICIOS_CATALOGO.map((item, index) => ({
            key: item.icon,
            indexLabel: String(index + 1).padStart(2, "0"),
            title: item.name,
            titleId: `titulo-servicio-pagina-${item.icon}`,
            text: item.text,
            detail: item.detail,
            icon: <ServicioStepIcon icon={item.icon} />,
            action:
              item.icon === "clases" ? (
                <div className="s-cta-row mt-5">
                  <Link href="/clases" className="s-btn">
                    Ver clases
                  </Link>
                  <Link href="/clases/reservar" className="s-btn-secondary">
                    Reservar hora
                  </Link>
                </div>
              ) : item.icon === "webs" ? (
                <div className="s-cta-row mt-5">
                  <Link href="/briefing" className="s-btn">
                    {BRIEFING_PAGE.ctaAbrir}
                  </Link>
                  <Link href="/proceso" className="s-link">
                    Cómo encargar una web
                  </Link>
                </div>
              ) : undefined,
          }))}
        />
      </SiteBand>

      <SiteBand labelledBy="titulo-servicios-contacto">
        <h2 id="titulo-servicios-contacto" className="s-band-heading">
          Empezar
        </h2>
        <p className="s-muted s-text-lead mt-4 leading-relaxed">
          Empieza por el{" "}
          <Link href="/briefing" className="s-link">
            briefing
          </Link>
          , o escribe por correo o WhatsApp. El precio y el alcance se cierran
          por escrito. No hay tarifas publicadas en la web.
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
