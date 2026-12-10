import type { Metadata } from "next";
import Link from "next/link";
import { ConsultaForm } from "../components/ConsultaForm";
import { ContactCtaRow } from "../components/ContactCtaRow";
import { HeroDiagonal } from "../components/HeroDiagonal";
import { HomePanel } from "../components/HomePanel";
import { ProcesoStepIcon } from "../components/ProcesoStepIcon";
import { ProcesoStepList } from "../components/ProcesoStepList";
import { ProjectPanel } from "../components/ProjectPanel";
import { ServicioStepIcon } from "../components/ServicioStepIcon";
import { SiteBand } from "../components/SiteBand";
import { HOME_SEO, buildPageMetadata } from "../lib/seo";
import {
  HOME_HERO_IMAGE,
  HOME_PROCESO,
  HOME_SERVICIOS,
  HOME_SOBRE,
  LEGAL,
  PROJECTS,
  SITE,
  legalLocalidad,
  legalLocalidadProvincia,
} from "../lib/site";
import { HomeMotion } from "./HomeMotion";

export const metadata: Metadata = buildPageMetadata({
  title: HOME_SEO.title,
  description: HOME_SEO.description,
  path: "/",
});

export default function Home() {
  const lead = (
    <>
      {HOME_SEO.lead.beforeProjects}
      <a href={HOME_SEO.lead.projectsHref} className="s-link">
        {HOME_SEO.lead.projectsLabel}
      </a>
      {HOME_SEO.lead.mid}
      <Link href={HOME_SEO.lead.clasesHref} className="s-link">
        {HOME_SEO.lead.clasesLabel}
      </Link>
      {HOME_SEO.lead.after}
    </>
  );

  return (
    <HomeMotion>
      <div className="s-home">
        <HeroDiagonal
          labelledBy="titulo"
          image={HOME_HERO_IMAGE}
          mediaAttrs={{ "data-home": "hero-media" }}
          title={HOME_SEO.h1}
          leads={[lead]}
          cta={
            <div data-home="cta">
              <ContactCtaRow />
            </div>
          }
        >
          <p className="s-muted mt-4 text-sm leading-relaxed">
            {legalLocalidad()} ·{" "}
            <a href={`tel:${SITE.phoneTel}`} className="s-link">
              {SITE.phoneDisplay}
            </a>
          </p>
        </HeroDiagonal>

        <SiteBand
          id="servicios"
          labelledBy="titulo-servicios"
          className="scroll-mt-16"
          data-home="panel"
        >
          <h2 id="titulo-servicios" className="s-band-heading">
            {HOME_SERVICIOS.title}
          </h2>
          <p className="s-muted mt-4 text-lg leading-relaxed">
            {HOME_SERVICIOS.lead}
          </p>
          <ProcesoStepList
            titleAs="h3"
            olClassName="s-proceso-list mt-8"
            items={HOME_SERVICIOS.items.map((item, index) => ({
              key: item.icon,
              indexLabel: String(index + 1).padStart(2, "0"),
              title: item.name,
              titleId: `titulo-servicio-${item.icon}`,
              text: item.text,
              icon: <ServicioStepIcon icon={item.icon} />,
              action: (
                <div className="s-cta-row mt-5">
                  {item.primaryHref.startsWith("/") ? (
                    <Link href={item.primaryHref} className="s-btn">
                      {item.primaryLabel}
                    </Link>
                  ) : (
                    <a href={item.primaryHref} className="s-btn">
                      {item.primaryLabel}
                    </a>
                  )}
                  {item.secondaryHref.startsWith("/") ? (
                    <Link
                      href={item.secondaryHref}
                      className="s-btn-secondary"
                    >
                      {item.secondaryLabel}
                    </Link>
                  ) : (
                    <a
                      href={item.secondaryHref}
                      className="s-btn-secondary"
                      {...(item.secondaryExternal
                        ? {
                            target: "_blank",
                            rel: "noopener noreferrer",
                          }
                        : {})}
                    >
                      {item.secondaryLabel}
                      {item.secondaryExternal ? (
                        <span className="sr-only">
                          {" "}
                          ({SITE.phoneDisplay}, se abre en una pestaña
                          nueva)
                        </span>
                      ) : null}
                    </a>
                  )}
                </div>
              ),
            }))}
          />
        </SiteBand>

        <SiteBand
          id="proceso"
          labelledBy="titulo-proceso"
          className="scroll-mt-16"
          data-home="panel"
        >
          <h2 id="titulo-proceso" className="s-band-heading">
            {HOME_PROCESO.title}
          </h2>
          <p className="s-muted mt-4 text-lg leading-relaxed">
            {HOME_PROCESO.lead}
          </p>
          <ProcesoStepList
            items={HOME_PROCESO.steps.map((step, index) => ({
              key: step.name,
              indexLabel: String(index + 1).padStart(2, "0"),
              title: step.name,
              text: step.text,
              icon: <ProcesoStepIcon icon={step.icon} />,
            }))}
          />
          <p className="mt-6">
            <Link href="/proceso" className="s-link">
              Ver el proceso completo
            </Link>
          </p>
          <ContactCtaRow className="mt-8" />
        </SiteBand>

        {PROJECTS.map((project, index) => (
          <ProjectPanel key={project.url} project={project} index={index} />
        ))}

        <HomePanel
          id="sobre"
          labelledBy="titulo-sobre"
          dark
          reverse
          bleed
          image={HOME_SOBRE.image}
          className="scroll-mt-16"
        >
          <h2 id="titulo-sobre" className="s-band-heading">
            {HOME_SOBRE.title}
          </h2>
          <p className="s-muted mt-4 text-lg leading-relaxed">
            {HOME_SOBRE.body}
          </p>
        </HomePanel>

        <SiteBand
          id="contacto"
          labelledBy="titulo-contacto"
          className="scroll-mt-16"
          maxWidth="5xl"
          data-home="panel"
        >
          <h2 id="titulo-contacto" className="s-band-heading">
            Contacto
          </h2>
          <p className="s-muted mx-auto mt-3 max-w-xl text-center text-base leading-relaxed">
            {LEGAL.titular}. {legalLocalidadProvincia()}.
          </p>
          <div className="s-home-contacto-split mt-8">
            <div>
              <ConsultaForm
                idPrefix="home-contacto"
                title="Escribe un mensaje"
              />
            </div>
            <div className="s-home-contacto-canales">
              <h3 className="s-muted s-mono text-sm uppercase tracking-wider">
                Canales
              </h3>
              <p className="mt-3 text-base leading-relaxed">
                {LEGAL.titular}
                <br />
                {legalLocalidadProvincia()}
              </p>
              <ul className="mt-6 flex flex-col gap-3 text-lg">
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
              <p className="mt-6">
                <Link href="/contacto" className="s-link">
                  Página de contacto completa
                </Link>
              </p>
            </div>
          </div>
        </SiteBand>
      </div>
    </HomeMotion>
  );
}
