import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactCtaRow } from "../components/ContactCtaRow";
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
  return (
    <HomeMotion>
      <div className="s-home">
        <section aria-labelledby="titulo" className="s-band">
          <div className="s-hero-diagonal">
            <div className="s-hero-diagonal__copy">
              <p
                data-home="brand"
                className="s-mono text-xl font-bold tracking-tight md:text-2xl"
              >
                {SITE.name}
              </p>
              <h1
                id="titulo"
                data-home="title"
                className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl lg:text-6xl"
              >
                {HOME_SEO.h1}
              </h1>
              <p
                data-home="lead"
                className="s-muted mt-6 text-lg leading-relaxed"
              >
                {HOME_SEO.lead.beforeProjects}
                <a href={HOME_SEO.lead.projectsHref} className="s-link">
                  {HOME_SEO.lead.projectsLabel}
                </a>
                {HOME_SEO.lead.mid}
                <Link href={HOME_SEO.lead.clasesHref} className="s-link">
                  {HOME_SEO.lead.clasesLabel}
                </Link>
                {HOME_SEO.lead.after}
              </p>
              <p className="s-muted mt-4 text-sm leading-relaxed">
                {LEGAL.titular} · {legalLocalidad()} ·{" "}
                <a href={`tel:${SITE.phoneTel}`} className="s-link">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <div data-home="cta">
                <ContactCtaRow className="mt-8" />
              </div>
            </div>
            <div className="s-hero-diagonal__media" data-home="hero-media">
              <Image
                src={HOME_HERO_IMAGE.src}
                alt={HOME_HERO_IMAGE.alt}
                fill
                priority
                sizes="(max-width: 767px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <SiteBand
          id="servicios"
          labelledBy="titulo-servicios"
          className="scroll-mt-16"
          data-home="panel"
        >
          <h2
            id="titulo-servicios"
            className="text-3xl font-bold tracking-tight md:text-4xl"
          >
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
          <h2
            id="titulo-proceso"
            className="text-3xl font-bold tracking-tight md:text-4xl"
          >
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
          image={HOME_SOBRE.image}
          className="scroll-mt-16"
        >
          <h2
            id="titulo-sobre"
            className="text-3xl font-bold tracking-tight md:text-4xl"
          >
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
          data-home="panel"
        >
          <h2
            id="titulo-contacto"
            className="s-muted s-mono text-sm uppercase tracking-wider"
          >
            Contacto
          </h2>
          <p className="s-muted mt-4 max-w-xl text-base leading-relaxed">
            {LEGAL.titular}. {legalLocalidadProvincia()}.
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
        </SiteBand>
      </div>
    </HomeMotion>
  );
}
