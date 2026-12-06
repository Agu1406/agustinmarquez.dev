import type { Metadata } from "next";
import { ContactCtaRow } from "../../components/ContactCtaRow";
import { PageIntro } from "../../components/PageIntro";
import { ProcesoStepIcon } from "../../components/ProcesoStepIcon";
import { SiteBand } from "../../components/SiteBand";
import { PROCESO_SEO, buildPageMetadata } from "../../lib/seo";
import { HOME_PROCESO } from "../../lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: PROCESO_SEO.title,
  description: PROCESO_SEO.description,
  path: "/proceso",
});

export default function ProcesoPage() {
  return (
    <div className="s-clases-home">
      <SiteBand labelledBy="titulo-proceso-page">
        <PageIntro
          items={[
            { label: "Inicio", href: "/" },
            { label: "Proceso" },
          ]}
          titleId="titulo-proceso-page"
          title={HOME_PROCESO.title}
          leads={[HOME_PROCESO.lead]}
        />
      </SiteBand>

      <SiteBand dark labelledBy="titulo-pasos-proceso">
        <h2
          id="titulo-pasos-proceso"
          className="s-muted s-mono text-sm uppercase tracking-wider"
        >
          Pasos
        </h2>
        <ol className="s-proceso-list mt-6">
          {HOME_PROCESO.steps.map((step, index) => (
            <li key={step.name} className="s-proceso-step">
              <ProcesoStepIcon icon={step.icon} />
              <div className="s-proceso-step-body">
                <p className="s-muted s-mono text-sm tracking-wider">
                  {String(index + 1).padStart(2, "0")} · {step.name}
                </p>
                <p className="mt-2 text-lg leading-relaxed">{step.text}</p>
                <p className="s-muted mt-3 text-base leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </SiteBand>

      <SiteBand labelledBy="titulo-proceso-contacto">
        <h2
          id="titulo-proceso-contacto"
          className="text-3xl font-bold tracking-tight md:text-4xl"
        >
          Empezar
        </h2>
        <p className="s-muted mt-4 text-lg leading-relaxed">
          Cuéntame el negocio por correo o WhatsApp y te respondo con los
          siguientes pasos.
        </p>
        <ContactCtaRow className="mt-8" />
      </SiteBand>
    </div>
  );
}
