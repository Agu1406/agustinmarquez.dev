import type { Metadata } from "next";
import { CLASES, CLASES_FAQ, CLASES_HUB, type Clase } from "./clases";
import { LEGAL, SITE, legalLocalidad } from "./site";

/** Teléfono E.164 (mismo que `SITE.phoneTel` / WhatsApp; sin inventar otro). */
export const PHONE_E164 = SITE.phoneTel;

export const HOME_SEO = {
  title: "Desarrollo web para negocios en Madrid",
  description:
    "Diseño y desarrollo de sitios web para negocios locales en Madrid. Proyectos publicados, contacto y clases de programación online.",
  h1: "Desarrollo web para negocios en Madrid.",
  /** Lead del hero (SSoT). Enlaces internos en page.tsx. */
  lead: {
    beforeProjects:
      "Diseño y programo webs para negocios locales en Madrid. Aquí van algunos ",
    projectsLabel: "publicados",
    projectsHref: "#proyectos",
    mid: ". También doy ",
    clasesLabel: "clases de programación online en Madrid",
    clasesHref: "/clases",
    after: ".",
  },
} as const;

/**
 * Intención primaria por URL (SSoT SEO). Espejo narrativo: CONTEXT.md §6b.
 * Una intención por URL; sin doorways por ciudad ni apuesta a fichas sin temario.
 */
export const SEO_INTENTIONS = {
  home: {
    path: "/",
    primary: "Desarrollo web para negocios en Madrid",
    secondary: ["sitios web negocios locales Madrid"] as const,
    notPrimary: ["desarrollo de software en Madrid"] as const,
  },
  clasesHub: {
    path: "/clases",
    primary: "Clases de programación online en Madrid",
    secondary: ["clases particulares programación Madrid", "online España"] as const,
    notPrimary: ["doorway por barrio o ciudad"] as const,
  },
  /** Punta de lanza: temario + tests + práctica. */
  java: {
    path: "/clases/java",
    primary: "Clases particulares de Java online en Madrid",
    secondary: [
      "profesor de java",
      "profesor de programación particular online",
      "tests y modo examen Java",
      "Java DAM DAW universitario",
    ] as const,
    notPrimary: ["multi-ciudad stuffing", "certificación Oracle como oferta"] as const,
  },
  python: {
    path: "/clases/python",
    primary: "Clases particulares de Python online en Madrid",
    secondary: [
      "profesor de python",
      "tests y modo examen Python",
      "Python ciclo universidad",
    ] as const,
    notPrimary: ["multi-ciudad stuffing"] as const,
  },
  reservar: {
    path: "/clases/reservar",
    primary: "Reservar clase de programación online en Madrid",
    secondary: ["reserva hora clase particular"] as const,
    notPrimary: ["keywords de materia (van en la ficha)"] as const,
  },
  proceso: {
    path: "/proceso",
    primary: "Cómo encargar una web en Madrid",
    secondary: ["proceso diseño web freelance", "briefing web negocio local"] as const,
    notPrimary: ["tarifas inventadas", "plazos inventados"] as const,
  },
  servicios: {
    path: "/servicios",
    primary: "Servicios de diseño y desarrollo en Madrid",
    secondary: [
      "diseño gráfico Madrid",
      "desarrollo web negocios locales",
      "clases programación online",
    ] as const,
    notPrimary: ["tarifas inventadas", "community management genérico"] as const,
  },
} as const;

export const RESERVA_SEO = {
  title: SEO_INTENTIONS.reservar.primary,
  description:
    "Reserva una clase particular de programación online en Madrid (España). Elige asignatura, día y hora en el calendario.",
} as const;

export const PROCESO_SEO = {
  title: SEO_INTENTIONS.proceso.primary,
  description:
    "Briefing, propuesta por escrito, diseño con tu contenido real y publicación en tu dominio. Cómo encargar una web para un negocio local en Madrid.",
} as const;

export const SERVICIOS_SEO = {
  title: SEO_INTENTIONS.servicios.primary,
  description:
    "Diseño gráfico, piezas para redes, diseño y desarrollo web, apps multiplataforma y clases de programación online. Catálogo de servicios en Madrid.",
} as const;

export const CONTACTO_SEO = {
  title: "Contacto",
  description: `Escribe a ${LEGAL.titular} desde Madrid: formulario, correo, WhatsApp, LinkedIn y GitHub. Dudas sobre webs locales o clases de programación online.`,
} as const;

/** Fichas destacadas en llms.txt (no el pie: el pie usa FOOTER_CLASES_LINKS). */
export const CLASES_FOOTER_SLUGS = [
  "java",
  "c",
  "python",
] as const;

/** Columna Clases del pie: 4 enlaces estables (hub, reserva, servicios, contacto). */
export const FOOTER_CLASES_LINKS = [
  { href: "/clases", label: "Todas las materias" },
  { href: "/clases/reservar", label: "Reservar" },
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
] as const;

const AREA_SERVED = [
  { "@type": "City", name: "Madrid" },
  { "@type": "AdministrativeArea", name: "Comunidad de Madrid" },
  { "@type": "Country", name: "España" },
] as const;

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Si false, no indexar. Por defecto true. */
  index?: boolean;
  /**
   * Si true, no aplica el template `%s | dominio` del layout.
   * Usar en títulos ya largos (fichas, temas).
   */
  absoluteTitle?: boolean;
};

const OG_IMAGE = {
  url: `${SITE.url}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: `${SITE.name}, desarrollo web y clases en Madrid`,
} as const;

/**
 * Metadata uniforme: title, description, canonical, Open Graph y Twitter.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  index = true,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const url = path === "/" ? SITE.url : `${SITE.url}${path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "es_ES",
      url,
      siteName: SITE.domain,
      title,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export function claseSeoTitle(clase: Clase): string {
  return `Clases de ${clase.nombre} online en Madrid`;
}

/** Meta description SERP: geo + modalidad; el body de la ficha sigue con descripcion/temario. */
export function claseSeoDescription(clase: Clase): string {
  if (clase.slug === "java") {
    return `Clases particulares de Java online en Madrid (España): módulo Programación LOE 0485, apuntes DAM/DAW y universidad, tests. Reserva hora con ${LEGAL.titular}.`;
  }
  if (clase.slug === "python") {
    return `Clases particulares de Python online en Madrid (España): apuntes de ciclo y universidad, tests y exámenes prácticos. Reserva hora con ${LEGAL.titular}.`;
  }
  if (clase.slug === "calidad-software") {
    return `Clases particulares de Calidad del Software online en Madrid (España). Apuntes del examen UNED y simulacros con solución. Reserva hora con ${LEGAL.titular}.`;
  }
  return `Clases particulares de ${clase.nombre} online en Madrid (España). Temario de Grado Superior y universitario, apuntes o tests según la ficha, y reserva de hora.`;
}

/** Title SERP de apunte: tema + materia, sin stuffing geo. */
export function teoriaTemaSeoTitle(
  temaTitulo: string,
  claseNombre: string,
): string {
  const title = `${temaTitulo} · ${claseNombre} (apuntes)`;
  if (title.length <= 60) return title;
  const short = `${temaTitulo} · ${claseNombre}`;
  if (short.length <= 60) return short;
  return `${temaTitulo.slice(0, 40).trimEnd()}… · ${claseNombre}`;
}

/** Meta description de tema: objetivo + «Apuntes de {materia}.», ≤160. */
export function teoriaTemaSeoDescription(
  resumen: string,
  claseNombre?: string,
): string {
  const oneLine = resumen.replace(/\s+/g, " ").trim();
  const base = oneLine.replace(/\.$/, "");
  const withContext = claseNombre
    ? `${base}. Apuntes de ${claseNombre}.`
    : `${base}.`;
  if (withContext.length <= 160) return withContext;
  const budget = 160 - (claseNombre ? `…. Apuntes de ${claseNombre}.`.length : 1);
  const clipped = base.slice(0, Math.max(40, budget)).trimEnd();
  return claseNombre
    ? `${clipped}…. Apuntes de ${claseNombre}.`
    : `${clipped}…`;
}

/** JSON-LD de apunte: LearningResource + BreadcrumbList. Solo hechos visibles. */
export function teoriaTemaJsonLd(opts: {
  temaTitulo: string;
  description: string;
  path: string;
  claseSlug: string;
  claseNombre: string;
}): Record<string, unknown> {
  const url = `${SITE.url}${opts.path}`;
  const claseUrl = `${SITE.url}/clases/${opts.claseSlug}`;
  const apuntesUrl = `${SITE.url}/clases/${opts.claseSlug}/teoria`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LearningResource",
        name: opts.temaTitulo,
        description: opts.description,
        url,
        inLanguage: "es",
        learningResourceType: "Apunte",
        isPartOf: {
          "@type": "Course",
          name: `Clases de ${opts.claseNombre} online en Madrid`,
          url: claseUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Clases",
            item: `${SITE.url}/clases`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: opts.claseNombre,
            item: claseUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Apuntes",
            item: apuntesUrl,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: opts.temaTitulo,
            item: url,
          },
        ],
      },
    ],
  };
}

export function claseSeoPath(slug: string): string {
  return `/clases/${slug}`;
}

/** JSON-LD global: persona + servicios + catálogo de clases. */
export function siteJsonLd(): Record<string, unknown> {
  const personId = `${SITE.url}/#person`;
  const serviceWebId = `${SITE.url}/#servicio-web`;
  const serviceClasesId = `${SITE.url}/#servicio-clases`;
  const catalogId = `${SITE.url}/clases#catalogo`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: LEGAL.titular,
        url: SITE.url,
        email: SITE.email,
        telephone: PHONE_E164,
        sameAs: [SITE.github, SITE.linkedin],
        jobTitle: "Desarrollador web y profesor particular",
        address: {
          "@type": "PostalAddress",
          addressLocality: legalLocalidad(),
          addressRegion: "Madrid",
          addressCountry: "ES",
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceWebId,
        name: "Servicios de diseño y desarrollo en Madrid",
        url: `${SITE.url}/servicios`,
        description: SERVICIOS_SEO.description,
        provider: { "@id": personId },
        areaServed: [...AREA_SERVED],
        email: SITE.email,
        telephone: PHONE_E164,
      },
      {
        "@type": "ProfessionalService",
        "@id": serviceClasesId,
        name: CLASES_HUB.title,
        url: `${SITE.url}/clases`,
        description: CLASES_HUB.metaDescription,
        provider: { "@id": personId },
        areaServed: [...AREA_SERVED],
        email: SITE.email,
        telephone: PHONE_E164,
      },
      {
        "@type": "OfferCatalog",
        "@id": catalogId,
        name: CLASES_HUB.title,
        url: `${SITE.url}/clases`,
        itemListElement: CLASES.map((clase, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Course",
            name: claseSeoTitle(clase),
            description: claseSeoDescription(clase),
            url: `${SITE.url}/clases/${clase.slug}`,
            provider: { "@id": personId },
            inLanguage: "es",
          },
        })),
      },
    ],
  };
}

/** FAQPage alineado con el HTML visible de /clases#faq. */
export function clasesFaqJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: CLASES_FAQ.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}

/** JSON-LD de ficha de clase: Course + BreadcrumbList. */
export function claseJsonLd(clase: Clase): Record<string, unknown> {
  const personId = `${SITE.url}/#person`;
  const url = `${SITE.url}/clases/${clase.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: claseSeoTitle(clase),
        description: claseSeoDescription(clase),
        url,
        provider: { "@id": personId },
        educationalLevel: "Grado Superior y universitario",
        inLanguage: "es",
        areaServed: [...AREA_SERVED],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Clases",
            item: `${SITE.url}/clases`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: clase.nombre,
            item: url,
          },
        ],
      },
    ],
  };
}
