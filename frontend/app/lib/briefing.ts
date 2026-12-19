/**
 * Copy y opciones del briefing de encargo (SSoT de `/briefing`).
 * Lenguaje pyme. Sin tarifas inventadas.
 * Copy ES: rule `copy-anti-ia` (sin `;`, sin em dash, sin puffery).
 */

export const BRIEFING_PAGE = {
  title: "Briefing de encargo",
  lead: "Cuéntame el negocio con tus palabras. Son unos minutos. Con eso preparo alcance y presupuesto por escrito, sin compromiso.",
  bandTitle: "Cuéntame el encargo",
  bandLead:
    "Seis pasos cortos. Puedes volver atrás cuando quieras. Al final te respondo por correo.",
  metaDescription:
    "Briefing para encargar una web u otro trabajo creativo: negocio, clientes y qué debe pasar. Formulario de Agustín Márquez en Madrid.",
  /** CTA reutilizado en /proceso y /servicios. */
  ctaAbrir: "Abrir briefing",
} as const;

export const BRIEFING_FASES = [
  {
    id: "datos",
    title: "Tú y tu trabajo",
    lead: "Solo para enviarte la propuesta. No se publica nada.",
  },
  {
    id: "negocio",
    title: "Tu negocio",
    lead: "Así entiendo a quién ayudo y en qué zona.",
  },
  {
    id: "necesitas",
    title: "Qué necesitas",
    lead: "No hace falta saber de informática. Marca lo que más se acerque.",
  },
  {
    id: "alcance",
    title: "Qué debe pasar",
    lead: "Qué quieres que haga quien entre en tu web (o vea el trabajo).",
  },
  {
    id: "material",
    title: "Material",
    lead: "Si tienes logo, textos o muestras, súbelos en un PDF o ZIP. Es opcional.",
  },
  {
    id: "cierre",
    title: "Plazo y envío",
    lead: "Orientativo. Si no lo tienes claro, elige «flexible» o «prefiero hablarlo».",
  },
] as const;

export const BRIEFING_TIPOS = [
  { value: "web", label: "Una web para mi negocio" },
  { value: "grafico", label: "Diseño gráfico (logo, cartel, folleto…)" },
  { value: "redes", label: "Piezas para redes sociales" },
  { value: "apps", label: "Una app o algo más complejo" },
  { value: "no-seguro", label: "Aún no lo tengo claro" },
] as const;

export const BRIEFING_WEB_ESTADO = [
  { value: "nueva", label: "Aún no tengo web" },
  { value: "tengo", label: "Ya tengo web y quiero mejorarla o cambiarla" },
  { value: "no-aplica", label: "No aplica (no es una web)" },
] as const;

export const BRIEFING_PUBLICO_TIPO = [
  { value: "particulares", label: "Sobre todo particulares" },
  { value: "empresas", label: "Sobre todo empresas" },
  { value: "ambos", label: "Particulares y empresas" },
] as const;

export const BRIEFING_ACCIONES = [
  { value: "llamar", label: "Que me llamen" },
  { value: "whatsapp", label: "Que me escriban por WhatsApp" },
  { value: "reservar", label: "Reservar cita u hora" },
  { value: "presupuesto", label: "Pedir presupuesto" },
  { value: "informar", label: "Informarse del negocio" },
  { value: "otra", label: "Otra (lo indico en notas)" },
] as const;

/** Casillas de necesidades (valores enviados en FormData como necesidades). */
export const BRIEFING_NECESIDADES = [
  { value: "formulario", label: "Formulario de contacto" },
  { value: "whatsapp", label: "Botón de WhatsApp" },
  { value: "reservas", label: "Reserva de citas online" },
  { value: "tienda", label: "Tienda o catálogo de productos" },
  { value: "servicios", label: "Varias páginas de servicios" },
  { value: "blog", label: "Noticias o blog" },
  { value: "idioma", label: "Otro idioma además del español" },
  { value: "no-se", label: "Aún no lo sé. Me asesoras tú" },
] as const;

export const BRIEFING_PLAZOS = [
  { value: "1mes", label: "En menos de un mes" },
  { value: "1-3", label: "En 1 a 3 meses" },
  { value: "3-6", label: "En 3 a 6 meses" },
  { value: "flexible", label: "Flexible, sin fecha fija" },
] as const;

/** Rangos orientativos. «hablarlo» evita inventar cifras nuestras. */
export const BRIEFING_PRESUPUESTO = [
  { value: "hasta-150", label: "Hasta unos 150 €" },
  { value: "250-500", label: "Entre 250 € y 500 €" },
  { value: "500-1k", label: "Entre 500 € y 1.000 €" },
  { value: "1k-2k", label: "Entre 1.000 € y 2.000 €" },
  { value: "2k-3k", label: "Entre 2.000 € y 3.000 €" },
  { value: "mas-3k", label: "3.000 € o más" },
  { value: "hablarlo", label: "Prefiero hablarlo" },
] as const;

/**
 * Etiquetas, placeholders, botones y mensajes del formulario / API.
 * Una sola fuente para UI y respuestas JSON.
 */
export const BRIEFING_UI = {
  formLeadBeforeLinks: "Preguntas en lenguaje claro. Si prefieres no usar el formulario, escribe a",
  formLeadOr: "o por",
  companionTitle: "Recorrido",
  companionIntro: "Seis pasos. El actual queda marcado.",
  companionMailCta: "Correo",
  companionWaCta: "WhatsApp",
  progressAria: "Fases del briefing",
  progressBarAria: (paso: number, total: number) =>
    `Progreso del briefing: paso ${paso} de ${total}`,
  pasoDe: (paso: number, total: number) => `Paso ${paso} de ${total}`,
  labels: {
    nombre: "Tu nombre",
    email: "Correo (opcional)",
    telefono: "Teléfono (opcional)",
    negocio: "Nombre del negocio",
    codigoPostal: "Código postal",
    ofrece: "¿A qué te dedicas? (dos frases bastan)",
    publicoTipo: "¿A quién atiendes sobre todo?",
    publico: "Cuéntame un poco más (opcional)",
    tipo: "¿Qué necesitas?",
    webEstado: "¿Ya tienes web?",
    plazo: "¿Para cuándo lo necesitas?",
    presupuesto: "Presupuesto orientativo",
    notas: "Algo más que deba saber (opcional)",
    materialLead:
      "Si tienes logo, textos o muestras, súbelos en un PDF o ZIP. Es opcional.",
  },
  placeholders: {
    negocio: "Ej. Cerrajeros Las Rozas",
    codigoPostal: "28232",
    ofrece: "Qué ofreces y en qué te diferencias, con tus palabras",
    publico: "Edad, barrio, tipo de cliente… lo que sepas",
    exito:
      "Ej. Me llaman más clientes de la zona. Ya no pierdo encargos por WhatsApp…",
    notas: "Referencias, lo que no quieres, fechas especiales…",
  },
  adjuntoEmptyTitle: "Sin adjunto",
  adjuntoEmptyHint: "PDF o ZIP · máx. 3 MB",
  adjuntoBtn: "Adjuntar PDF o ZIP",
  adjuntoQuitar: "Quitar",
  adjuntoChange: "Cambiar fichero",
  privacyBeforeLink: "Acepto la",
  privacyLink: "política de privacidad",
  privacyAfterLink: "y declaro que tengo 14 años o más.",
  btnInicio: "Inicio",
  btnAtras: "Atrás",
  btnSiguiente: "Siguiente",
  btnEnviar: "Enviar briefing",
  btnEnviando: "Enviando…",
  btnOtro: "Enviar otro briefing",
  successTitle: "Briefing enviado",
  successExtraBefore: "Si necesitas añadir algo, escribe a",
  successExtraOr: "o por",
  msg: {
    sending: "Enviando…",
    ok: "Briefing enviado. Te respondo con los siguientes pasos.",
    needContacto: "Indica un teléfono o un correo.",
    needNecesidad: "Marca al menos una necesidad (o «aún no lo sé»).",
    needPrivacy:
      "Debes aceptar la política de privacidad y declarar que tienes 14 años o más.",
    sendFail: "No se pudo enviar. Usa el correo o WhatsApp del contacto.",
    rateLimit: "Demasiados envíos. Prueba más tarde o usa WhatsApp.",
    invalidData: "Datos inválidos.",
    missingRequired: "Completa los campos obligatorios.",
    badEmail: "El correo no es válido.",
    badCodigoPostal: "El código postal debe tener 5 dígitos.",
    badTipo: "Tipo de encargo no válido.",
    badPublico: "Tipo de cliente no válido.",
    badWebEstado: "Estado de la web no válido.",
    badAccion: "Acción principal no válida.",
    badPlazo: "Plazo no válido.",
    badPresupuesto: "Presupuesto no válido.",
    adjuntoTooBig: "El adjunto supera 3 MB. Comprime el PDF o ZIP.",
    adjuntoBadExt: "Solo se admiten PDF o ZIP.",
    adjuntoBadMime: "Tipo de fichero no permitido.",
    adjuntoBadMagic: "El adjunto no es un PDF o ZIP válido.",
    notConfigured:
      "El formulario no está configurado. Usa el correo o WhatsApp de contacto.",
    mailFail: "No se pudo enviar. Prueba el correo o WhatsApp de contacto.",
  },
  mailIntro: "Briefing de encargo (formulario web por fases).",
} as const;

export type BriefingTipo = (typeof BRIEFING_TIPOS)[number]["value"];
export type BriefingAccion = (typeof BRIEFING_ACCIONES)[number]["value"];
export type BriefingFaseId = (typeof BRIEFING_FASES)[number]["id"];

/** Etiquetas de la fase «alcance» según tipo de encargo. */
export function briefingAlcanceCopy(tipo: BriefingTipo): {
  accionLabel: string;
  necesidadesLead: string;
  exitoLabel: string;
} {
  if (tipo === "web" || tipo === "no-seguro") {
    return {
      accionLabel: "Cuando alguien entra en tu web, ¿qué quieres que haga?",
      necesidadesLead: "Marca lo que te gustaría (puedes elegir varias):",
      exitoLabel:
        "En el plazo de un año, ¿qué te gustaría que haya hecho la web por tu negocio?",
    };
  }
  if (tipo === "grafico") {
    return {
      accionLabel: "¿Para qué se usará sobre todo la pieza?",
      necesidadesLead: "Si también hay web o algo digital, marca lo que aplique:",
      exitoLabel:
        "En el plazo de un año, ¿qué te gustaría que haya hecho este trabajo por tu negocio?",
    };
  }
  if (tipo === "redes") {
    return {
      accionLabel: "¿Qué quieres que haga quien vea el contenido?",
      necesidadesLead: "Si conecta con tu web, marca lo que aplique:",
      exitoLabel:
        "En el plazo de un año, ¿qué te gustaría que haya hecho este trabajo por tu negocio?",
    };
  }
  return {
    accionLabel: "¿Cuál es el resultado principal que buscas?",
    necesidadesLead: "Marca lo que creas que necesitas (o «aún no lo sé»):",
    exitoLabel:
      "En el plazo de un año, ¿qué te gustaría que haya hecho este trabajo por tu negocio?",
  };
}
