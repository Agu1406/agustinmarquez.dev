/**
 * Datos del titular y del sitio. Se usan en el aviso legal, la política de
 * privacidad y el pie de página. Completa titular, NIF y domicilio antes de
 * publicar (assertLegalIdentity lo exige en producción).
 */
export const SITE = {
  name: "Agustín Márquez",
  domain: "agustinmarquez.dev",
  url: "https://agustinmarquez.dev",
  email: "agustin6041@outlook.es",
  phoneDisplay: "691 64 36 61",
  /** E.164 para `tel:` (mismo número que WhatsApp; no inventar otro). */
  phoneTel: "+34691643661",
  whatsappUrl: "https://wa.me/34691643661",
  linkedin: "https://www.linkedin.com/in/agustin6041/",
  github: "https://github.com/Agu1406",
} as const;

/**
 * Reservas de clases en Cal.com. `eventoGeneral` es el tipo de evento que
 * usan todas las materias salvo las que declaren `evento` en lib/clases.ts.
 * `scheduleId` / `eventTypeId` alimentan el aviso de días libres (API v2).
 * La clave va en `CAL_API_KEY` (solo servidor).
 */
export const CAL = {
  usuario: "agu1406",
  eventoGeneral: "clase",
  baseUrl: "https://cal.com",
  apiBaseUrl: "https://api.cal.com/v2",
  /** Horario «Horas laborables» ligado al evento clase. */
  scheduleId: 2775290,
  /** Evento «Clase particular» (slug clase). */
  eventTypeId: 8317198,
  timeZone: "Europe/Madrid",
  /**
   * Destino de confirmación en esta web (embed → bookingSuccessfulV2).
   * El redirect nativo de Cal (`successRedirectUrl` en el event type) exige
   * plan Team; aquí no se configura en Cal (403 en personal).
   */
  successRedirectUrl: "https://agustinmarquez.dev/clases/reservar/ok",
} as const;

export const LEGAL = {
  titular: "Agustín Antonio Marquéz Piña",
  nif: "54951141R",
  domicilio: "Las Rozas de Madrid, Madrid, España",
  actividad:
    "Diseño y desarrollo de sitios web y clases particulares de programación online",
  lastUpdate: "19 de diciembre de 2026",
} as const;

/** Permiso educativo no exclusivo al IES Arquitecto Ventura Rodríguez (aviso legal). */
export const LICENCIA_IES_VENTURA = {
  centro: "IES Arquitecto Ventura Rodríguez",
  alcance:
    "Apuntes, bancos de test, ejercicios y demás contenido didáctico elaborado por el titular para sus clases",
  exclusiones:
    "No incluye materiales de terceros, PDFs de otros centros, datos personales de alumnado ni el diseño o código de esta web",
  atribucion:
    "Atribución razonable al titular cuando se reutilice el material en el ámbito del centro",
  nota: "No es una licencia pública tipo Creative Commons ni autoriza redistribución abierta en internet",
} as const;

/**
 * Panel compañero del formulario de consulta (split form | aside).
 * Una sola fuente de verdad para home, /contacto y fichas.
 * Iconos: ids de ClaseAccionIcon.
 */
export const CONTACTO_COMPANERO = {
  title: "Contacto directo",
  intro:
    "Escríbeme sin urgencia para aclarar dudas, revisar temario, responder preguntas o pedir información general. Para qué escribir:",
  motivos: [
    {
      icon: "seguimiento" as const,
      texto: "Web para un negocio local",
    },
    {
      icon: "apuntes" as const,
      texto: "Clase o temario de programación",
    },
    {
      icon: "examen" as const,
      texto: "Presupuesto o alcance de un encargo",
    },
    {
      icon: "consulta" as const,
      texto: "Otra duda",
    },
  ],
  cierreAntes:
    "Asignatura o URL del negocio, plazo si lo hay, y adjunto si aplica.",
  horarioNegrita: "Contesto entre las 12:00 y las 00:00 (Madrid).",
  cierreDespues:
    "Respuesta en menos de 24 horas. Si prefieres no usar el formulario, escríbeme por correo:",
  atajos: {
    primary: { href: "/briefing", label: "Abrir briefing" },
    secondary: { href: "/servicios", label: "Ver servicios" },
  },
  atajosClase: {
    primary: { href: "/clases/reservar", label: "Reservar clase" },
    secondary: { href: "/clases", label: "Ver clases" },
  },
} as const;

/**
 * Localidad pública (NAP, pie, schema, marketing): provincia del domicilio.
 * El municipio completo solo sale en páginas legales vía `LEGAL.domicilio`.
 */
export function legalLocalidad(): string {
  const parts = LEGAL.domicilio.split(",").map((part) => part.trim());
  return parts[1] || parts[0]!;
}

/** Misma localidad pública (sin repetir «Madrid, Madrid»). */
export function legalLocalidadProvincia(): string {
  return legalLocalidad();
}

/**
 * En producción, un dato legal vacío rompe la página. En desarrollo se
 * sigue viendo el texto para poder revisarlo.
 */
export function assertLegalIdentity(): void {
  if (process.env.NODE_ENV !== "production") return;

  const pending = "PENDIENTE";
  const missing = (
    [
      ["titular", LEGAL.titular],
      ["nif", LEGAL.nif],
      ["domicilio", LEGAL.domicilio],
    ] as const
  ).filter(([, value]) => value.includes(pending));

  if (missing.length > 0) {
    throw new Error(
      `Faltan datos legales (${missing.map(([key]) => key).join(", ")}). Completa LEGAL en frontend/app/lib/site.ts antes de publicar.`
    );
  }
}

/** Imagen del hero de portada. */
export const HOME_HERO_IMAGE = {
  src: "/home/home.jpg",
  alt: "Pantalla de editor de código en modo oscuro",
} as const;

/** Intro split de la ficha `/clases/java`. */
export const JAVA_HERO_IMAGE = {
  src: "/clases/java/hero-escritorio.jpg",
  alt: "Portátil con editor de código abierto sobre un escritorio de madera",
} as const;

/**
 * Heroes de landings (Pexels genéricos en `/heroes/`).
 * `claseFicha` apunta al mismo archivo que `clasesHub`; `reservar` al de `contacto`.
 */
export const HERO_IMAGES = {
  clasesHub: {
    src: "/heroes/clases-hub.jpg",
    alt: "Persona programando en un portátil con código en pantalla",
  },
  proceso: {
    src: "/heroes/proceso.jpg",
    alt: "Manos escribiendo código en un teclado frente a un monitor",
  },
  contacto: {
    src: "/heroes/contacto.jpg",
    alt: "Desarrollador trabajando con varios monitores de código",
  },
  /** Fichas `/clases/[asignatura]` distintas de Java (mismo archivo que hub). */
  claseFicha: {
    src: "/heroes/clases-hub.jpg",
    alt: "Persona programando en un portátil con código en pantalla",
  },
  /** Reservar / ok / no-disponible (mismo archivo que contacto). */
  reservar: {
    src: "/heroes/contacto.jpg",
    alt: "Desarrollador trabajando con varios monitores de código",
  },
} as const;

/** Franja «Para quién» de `/clases/java` (Pexels / Mikhail Nilov). */
export const JAVA_PARA_QUIEN_IMAGE = {
  src: "/clases/java/para-quien.jpg",
  alt: "Dos personas programando en monitores en un aula o coworking",
} as const;

/** Teaser `#servicios` + catálogo `/servicios`: ver `servicios.ts`. */
export {
  HOME_SERVICIOS,
  SERVICIOS_CATALOGO,
  SERVICIOS_PAGE,
  type ServicioIconId,
} from "./servicios";

/** Proceso de encargo (home + `/proceso`). Sin tarifas ni plazos inventados. */
export const HOME_PROCESO = {
  title: "Cómo encargar una web",
  lead: "Cuatro pasos claros: me cuentas el negocio, te paso alcance por escrito, montamos la web con tu contenido y la publicamos en tu dominio.",
  steps: [
    {
      icon: "briefing" as const,
      name: "Briefing",
      text: "Rellenas el briefing en la web (o me escribes). Qué ofreces, a quién te diriges y qué debe hacer el sitio (llamar, reservar, pedir presupuesto).",
      detail:
        "El formulario de /briefing ordena negocio, público, materiales y dominio. No hace falta un documento largo. Con eso preparo la propuesta. También vale correo o WhatsApp si lo prefieres.",
    },
    {
      icon: "propuesta" as const,
      name: "Propuesta",
      text: "Te respondo con alcance, exclusiones y presupuesto cerrado. Lo lees con calma y decides sin compromiso.",
      detail:
        "La propuesta deja por escrito páginas, formularios, legales y qué queda fuera (redacción, foto, hosting si lo gestionas tú). El precio y el alcance se cierran aquí. No hay tarifas publicadas en la web.",
    },
    {
      icon: "desarrollo" as const,
      name: "Diseño y desarrollo",
      text: "Montamos la web con tu contenido real, contacto usable y páginas legales, no con textos de relleno.",
      detail:
        "Vas viendo avances con tu material. Revisamos móvil, enlaces y formularios antes de dar por bueno el sitio. Los cambios de alcance se hablan. No se asumen rondas infinitas.",
    },
    {
      icon: "publicacion" as const,
      name: "Publicación",
      text: "Publicamos en tu dominio y dejamos el sitio listo para que te encuentren y te contacten.",
      detail:
        "Dominio, HTTPS y páginas legales en su sitio. Te entrego accesos y una explicación breve de cómo tocar lo esencial. El mantenimiento posterior se acuerda aparte si lo necesitas.",
    },
  ],
} as const;

export type ProcesoIconId = (typeof HOME_PROCESO.steps)[number]["icon"];

/** Copy + retrato de la franja Sobre (home). Formación ya publicada en CLASES_HUB. */
export const HOME_SOBRE = {
  title: "Sobre mí",
  body: `Me llamo ${LEGAL.titular}. Cursé DAW, DAM e Ingeniería Industrial y trabajo desde ${legalLocalidad()}. Diseño y programo webs de cliente y doy clases particulares online.`,
  image: {
    src: "/home/sobre-agustin.webp",
    alt: `Retrato de ${LEGAL.titular}`,
    kind: "photo" as const,
  },
} as const;

/** Orden: stack custom más fuerte primero; CMS/SaaS al final. */
export const PROJECTS = [
  {
    name: "Los Cerrajeros Madrid",
    url: "https://www.loscerrajerosmadrid.es",
    description:
      "Cerrajería urgente 24h en Madrid y sur: landings por barrio y servicio, blog, contacto y páginas legales. SSG Astro con Content Collections. Formularios de contacto y derechos en API Vercel. GTM solo tras consentimiento. i18n en español y /en.",
    stack: [
      "Astro 5",
      "Tailwind 4",
      "TypeScript",
      "Vercel",
      "Content Collections",
      "i18n",
    ] as const,
    nofollow: false,
    image: {
      src: "/home/proyecto-cerrajeros-shot.webp",
      alt: "Captura de la portada de loscerrajerosmadrid.es",
      kind: "shot" as const,
    },
  },
  {
    name: "Ikaro Men's Barber",
    url: "https://ikaromenbarbershop.es",
    description:
      "Landing one-page de barbería en Las Rozas: servicios, equipo, reseñas y reserva online con Booksy. Astro SSG, datos en una sola fuente, chequeo legal en el build y deploy en Cloudflare Pages. Barra sticky móvil Reservar/Llamar.",
    stack: [
      "Astro 7",
      "TypeScript",
      "Booksy",
      "Cloudflare Pages",
      "Playwright",
    ] as const,
    nofollow: false,
    image: {
      src: "/home/proyecto-ikaro-shot.webp",
      alt: "Captura de la portada de ikaromenbarbershop.es",
      kind: "shot" as const,
    },
  },
  {
    name: "Motorwears",
    url: "https://www.motorwears.es/",
    description:
      "Tienda online de merchandising y ropa de F1 y motorsport: catálogo, carrito y pedidos.",
    stack: ["Palbin", "HTML", "CSS", "JavaScript"] as const,
    nofollow: false,
    image: {
      src: "/home/proyecto-motorwears-shot.webp",
      alt: "Captura de la portada de motorwears.es",
      kind: "shot" as const,
    },
  },
  {
    name: "Reparación de Tejados Madrid",
    url: "https://reparacionentejadosmadrid.es",
    description:
      "Web de reparación de tejados y cubiertas en Madrid orientada a SEO local (servicios y zonas) y contacto. WordPress con tema Divi.",
    stack: ["WordPress", "Divi", "HTML", "CSS", "JavaScript"] as const,
    nofollow: true,
    image: {
      src: "/home/proyecto-tejado-shot.webp",
      alt: "Captura de la portada de reparacionentejadosmadrid.es",
      kind: "shot" as const,
    },
  },
] as const;
