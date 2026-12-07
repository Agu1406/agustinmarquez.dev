import type { Metadata } from "next";
import { ConsultaForm } from "../../components/ConsultaForm";
import { PageIntro } from "../../components/PageIntro";
import { SiteBand } from "../../components/SiteBand";
import { CONTACTO_SEO, buildPageMetadata } from "../../lib/seo";
import { LEGAL, SITE, legalLocalidadProvincia } from "../../lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: CONTACTO_SEO.title,
  description: CONTACTO_SEO.description,
  path: "/contacto",
});

export default function ContactoPage() {
  return (
    <div className="s-clases-home">
      <SiteBand labelledBy="titulo-contacto-page">
        <PageIntro
          items={[
            { label: "Inicio", href: "/" },
            { label: "Contacto" },
          ]}
          titleId="titulo-contacto-page"
          title="Contacto"
          leads={[
            `${LEGAL.titular}. ${legalLocalidadProvincia()}. Escribe sin urgencia para webs, clases o información general.`,
          ]}
        />
        <ul className="mt-8 flex flex-col gap-3 text-lg">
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
      </SiteBand>

      <SiteBand dark labelledBy="titulo-contacto-form">
        <ConsultaForm
          idPrefix="contacto-page"
          headingId="titulo-contacto-form"
        />
      </SiteBand>
    </div>
  );
}
