import type { Metadata } from "next";
import { ConsultaBand } from "../../components/ConsultaBand";
import { ContactCtaRow } from "../../components/ContactCtaRow";
import { HeroDiagonal } from "../../components/HeroDiagonal";
import { BRIEFING_PAGE } from "../../lib/briefing";
import { CONTACTO_SEO, buildPageMetadata } from "../../lib/seo";
import { HERO_IMAGES, SITE, legalLocalidadProvincia } from "../../lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: CONTACTO_SEO.title,
  description: CONTACTO_SEO.description,
  path: "/contacto",
});

export default function ContactoPage() {
  return (
    <div className="s-clases-home">
      <HeroDiagonal
        labelledBy="titulo-contacto-page"
        image={HERO_IMAGES.contacto}
        variant="ficha"
        items={[
          { label: "Inicio", href: "/" },
          { label: "Contacto" },
        ]}
        title="Contacto"
        leads={[
          `${legalLocalidadProvincia()}. Escribe sin urgencia para webs locales, clases de programación online o información general.`,
        ]}
        cta={
          <ContactCtaRow
            primaryHref="/briefing"
            primaryLabel={BRIEFING_PAGE.ctaAbrir}
            primaryInternal
          />
        }
        afterCta={
          <ul className="mt-8 flex flex-col gap-3 s-text-lead">
            <li>
              <a href={`mailto:${SITE.email}`} className="s-link">
                {SITE.email}
              </a>
            </li>
            <li>
              <a
                href={SITE.whatsappUrl}
                className="s-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp {SITE.phoneDisplay}
                <span className="sr-only">
                  {" "}
                  (se abre en una pestaña nueva)
                </span>
              </a>
            </li>
            <li>
              <a
                href={SITE.linkedin}
                className="s-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
                <span className="sr-only">
                  {" "}
                  (se abre en una pestaña nueva)
                </span>
              </a>
            </li>
            <li>
              <a
                href={SITE.github}
                className="s-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <span className="sr-only">
                  {" "}
                  (se abre en una pestaña nueva)
                </span>
              </a>
            </li>
          </ul>
        }
      />

      <ConsultaBand
        id="contacto-form"
        headingId="titulo-contacto-form"
        idPrefix="contacto-page"
        dark
      />
    </div>
  );
}
