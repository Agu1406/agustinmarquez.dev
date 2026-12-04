import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomePanel } from "../components/HomePanel";
import { ProcesoStepIcon } from "../components/ProcesoStepIcon";
import { ProjectPanel } from "../components/ProjectPanel";
import { ServicioStepIcon } from "../components/ServicioStepIcon";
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
              <div data-home="cta" className="s-cta-row mt-8">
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

        <section
          id="servicios"
          aria-labelledby="titulo-servicios"
          data-home="panel"
          className="s-band scroll-mt-16"
        >
          <div className="s-band-inner max-w-3xl">
            <h2
              id="titulo-servicios"
              className="text-3xl font-bold tracking-tight md:text-4xl"
            >
              {HOME_SERVICIOS.title}
            </h2>
            <p className="s-muted mt-4 text-lg leading-relaxed">
              {HOME_SERVICIOS.lead}
            </p>
            <ol className="s-proceso-list mt-8">
              {HOME_SERVICIOS.items.map((item, index) => (
                <li key={item.icon} className="s-proceso-step">
                  <ServicioStepIcon icon={item.icon} />
                  <div className="s-proceso-step-body">
                    <h3
                      id={`titulo-servicio-${item.icon}`}
                      className="s-muted s-mono text-sm tracking-wider font-normal"
                    >
                      {String(index + 1).padStart(2, "0")} · {item.name}
                    </h3>
                    <p className="s-muted mt-2 text-lg leading-relaxed">
                      {item.text}
                    </p>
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
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="proceso"
          aria-labelledby="titulo-proceso"
          data-home="panel"
          className="s-band scroll-mt-16"
        >
          <div className="s-band-inner max-w-3xl">
            <h2
              id="titulo-proceso"
              className="text-3xl font-bold tracking-tight md:text-4xl"
            >
              {HOME_PROCESO.title}
            </h2>
            <p className="s-muted mt-4 text-lg leading-relaxed">
              {HOME_PROCESO.lead}
            </p>
            <ol className="s-proceso-list mt-6">
              {HOME_PROCESO.steps.map((step, index) => (
                <li key={step.name} className="s-proceso-step">
                  <ProcesoStepIcon icon={step.icon} />
                  <div className="s-proceso-step-body">
                    <p className="s-muted s-mono text-sm tracking-wider">
                      {String(index + 1).padStart(2, "0")} · {step.name}
                    </p>
                    <p className="s-muted mt-2 text-lg leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6">
              <Link href="/proceso" className="s-link">
                Ver el proceso completo
              </Link>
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

        <section
          id="contacto"
          aria-labelledby="titulo-contacto"
          data-home="panel"
          className="s-band scroll-mt-16"
        >
          <div className="s-band-inner max-w-3xl">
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
          </div>
        </section>
      </div>
    </HomeMotion>
  );
}
