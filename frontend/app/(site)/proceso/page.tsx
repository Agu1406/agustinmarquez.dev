import type { Metadata } from "next";
import Link from "next/link";
import { ProcesoStepIcon } from "../../components/ProcesoStepIcon";
import { PROCESO_SEO, buildPageMetadata } from "../../lib/seo";
import { HOME_PROCESO, SITE } from "../../lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: PROCESO_SEO.title,
  description: PROCESO_SEO.description,
  path: "/proceso",
});

export default function ProcesoPage() {
  return (
    <div className="s-clases-home">
      <section aria-labelledby="titulo-proceso-page" className="s-band">
        <div className="s-band-inner max-w-3xl">
          <p className="s-muted s-mono text-sm">
            <Link href="/" className="s-link">
              Inicio
            </Link>
            <span aria-hidden="true"> / </span>
            <span>Proceso</span>
          </p>
          <h1
            id="titulo-proceso-page"
            className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl"
          >
            {HOME_PROCESO.title}
          </h1>
          <p className="s-muted mt-6 text-lg leading-relaxed">
            {HOME_PROCESO.lead}
          </p>
        </div>
      </section>

      <section
        aria-labelledby="titulo-pasos-proceso"
        className="s-band s-band-dark"
      >
        <div className="s-band-inner max-w-3xl">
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
        </div>
      </section>

      <section
        aria-labelledby="titulo-proceso-contacto"
        className="s-band"
      >
        <div className="s-band-inner max-w-3xl">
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
          <div className="s-cta-row mt-8">
            <a href={`mailto:${SITE.email}`} className="s-btn">
              ¡Enviar un correo!
            </a>
            <a
              href={SITE.whatsappUrl}
              className="s-btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
              <span className="sr-only">
                {" "}
                ({SITE.phoneDisplay}, se abre en una pestaña nueva)
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
