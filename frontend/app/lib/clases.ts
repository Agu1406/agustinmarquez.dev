import { CAL, LEGAL } from "./site";

/**
 * Materias y lenguajes que se enseñan. Cada elemento genera
 * /clases/<slug>. El banco de preguntas, si existe, vive en lib/tests/.
 */
export type ClaseGrupo = "Lenguaje" | "Materia";

export type ClaseCover = {
  src: string;
  alt: string;
  /** Logo / marca tipográfica (contain), no foto a sangre. */
  kind: "logo" | "type";
  /**
   * Hex de marca Simple Icons (sin #), solo `kind: "logo"`.
   * Colorea el pictograma en la rejilla; las marcas tipográficas no lo usan.
   */
  brandHex?: string;
};

export type Clase = {
  slug: string;
  nombre: string;
  grupo: ClaseGrupo;
  descripcion: string;
  /** Cover del hub /clases (logo o marca tipográfica; ver DESIGN.md). */
  image: ClaseCover;
  /** PDF en /public/clases/<slug>/, si hay material de contraste. */
  pdf?: { etiqueta: string; archivo: string };
  /**
   * Slug de un evento de Cal.com propio para esta materia. Sin él se usa
   * el evento general (CAL.eventoGeneral).
   */
  evento?: string;
};

/** Copy del hero de /clases (SEO / keywords; bio en Sobre). */
export const CLASES_HUB = {
  title: "Clases de programación online en Madrid",
  description:
    "Clases particulares online desde Madrid para ciclo, universidad y TFG. Reserva en la ficha. Si no ves tu materia, elige TFG o la más cercana.",
  metaDescription: `Clases particulares de programación online en Madrid (España): Grado Superior, universitario y TFG. Apuntes, tests y reserva con ${LEGAL.titular}.`,
} as const;

/** FAQ del hub /clases. Sin tarifas numéricas. Respuesta primero (AEO). */
export const CLASES_FAQ = [
  {
    q: "¿Las clases son online?",
    a: "Sí: son clases particulares online desde Madrid, España.",
  },
  {
    q: "¿Cómo reservo una hora?",
    a: "Pulsa Reservar hora en la asignatura (o en TFG). Los logos solo identifican. También sirve la barra inferior del móvil o WhatsApp.",
  },
  {
    q: "¿Qué pasa con las clases que ya teníamos acordadas?",
    a: "Siguen en pie. La web es para reservar horas nuevas. Lo ya quedado por WhatsApp u otro canal no se cancela al usar el calendario.",
  },
  {
    q: "¿Cuál es el horario?",
    a: "La base habitual es por la mañana (hora de Madrid). Algunos días hay más horas, también por la tarde: salen en la página de reserva bajo «Días con más huecos». Si acabas de ver un hueco nuevo y no aparece, recarga en unos minutos.",
  },
  {
    q: "¿Qué elijo si no veo mi asignatura?",
    a: "Elige TFG si es proyecto fin de grado o similar, o la materia más cercana del catálogo. En la reserva queda como etiqueta. El contenido de la clase lo adaptamos.",
  },
  {
    q: "¿Qué incluye?",
    a: "Apuntes, tests y reserva de hora según la asignatura. En cada ficha ves qué hay listo. En TFG el foco es mentoring del proyecto, no un temario fijo.",
  },
  {
    q: "¿Qué materias das?",
    a: "Las del catálogo de esta página: lenguajes, móvil, bases de datos, materias de apoyo de Grado Superior y universidad, y TFG / proyectos.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "El precio se concreta al reservar o por WhatsApp. No hay tarifas publicadas en la web.",
  },
] as const;

/**
 * Políticas de reserva (SSoT). FichaReserva + AvisoRevisionNocturna.
 * Hora de Madrid; cada hueco Cal = 1 h.
 */
export const RESERVA_POLITICA = {
  medianoche:
    "Las reservas se revisan por última vez a medianoche (hora de Madrid). Si reservas una mañana después de esa revisión, puede no ser válida si al día siguiente ocupo la mañana en otras cosas.",
  duracion:
    "Cada reserva dura una hora. Si necesitas más tiempo, haz varias reservas seguidas.",
  cancelar:
    "Para cancelar o cambiar la hora usa el enlace del correo de confirmación de Cal.com. Si no lo encuentras, escríbeme por WhatsApp.",
} as const;

/**
 * Hex de marca (Simple Icons u homólogo visible).
 * OpenJDK en SI es `#000000`; usamos naranja Java `#ED8B00` para legibilidad.
 * C# usa el hex de .NET (`#512BD4`). Marcas = trademark de sus titulares.
 */
function logo(slug: string, alt: string, brandHex: string): ClaseCover {
  return { src: `/clases/covers/${slug}.svg`, alt, kind: "logo", brandHex };
}

function typeMark(slug: string, alt: string): ClaseCover {
  return { src: `/clases/covers/${slug}.svg`, alt, kind: "type" };
}

export const CLASES: readonly Clase[] = [
  {
    slug: "java",
    nombre: "Java",
    grupo: "Lenguaje",
    descripcion:
      "Clases particulares de Java online desde Madrid. Temario DAM/DAW y universidad, con apuntes, tests y exámenes en esta ficha.",
    image: logo("java", "Pictograma de taza (Java)", "ED8B00"),
  },
  {
    slug: "python",
    nombre: "Python",
    grupo: "Lenguaje",
    descripcion:
      "Clases particulares de Python online desde Madrid. Ciclo y universidad, con apuntes, tests y exámenes en esta ficha.",
    image: logo("python", "Logo de Python", "3776AB"),
  },
  {
    slug: "c",
    nombre: "C",
    grupo: "Lenguaje",
    descripcion:
      "Clases de C online: tipos, control de flujo, cadenas y memoria. Temario de ciclo y grado.",
    image: logo("c", "Logo del lenguaje C", "A8B9CC"),
  },
  {
    slug: "cpp",
    nombre: "C++",
    grupo: "Lenguaje",
    descripcion:
      "Clases de C++ y STL online: clases, contenedores e iteradores. Temario de ciclo y universidad.",
    image: logo("cpp", "Logo de C++", "00599C"),
  },
  {
    slug: "csharp",
    nombre: "C#",
    grupo: "Lenguaje",
    descripcion:
      "Clases de C# y .NET online: tipos, sintaxis y ejercicios. Temario de ciclo y universidad.",
    image: logo("csharp", "Logo de C# / .NET", "512BD4"),
  },
  {
    slug: "javascript",
    nombre: "JavaScript",
    grupo: "Lenguaje",
    descripcion:
      "Clases de JavaScript online: el lenguaje, el DOM y los eventos. Temario de ciclo y grado.",
    image: logo("javascript", "Logo de JavaScript", "F7DF1E"),
  },
  {
    slug: "php",
    nombre: "PHP",
    grupo: "Lenguaje",
    descripcion:
      "Clases de PHP online: formularios, sesión y el ciclo petición-respuesta. Temario DAW y universidad.",
    image: logo("php", "Logo de PHP", "777BB4"),
  },
  {
    slug: "sql",
    nombre: "SQL",
    grupo: "Lenguaje",
    descripcion:
      "Clases de SQL online: consultas, claves y el modelo relacional. Temario de ciclo y universidad.",
    image: logo("sql", "Logo de MySQL (referencia SQL)", "4479A1"),
  },
  {
    slug: "linux",
    nombre: "Linux",
    grupo: "Lenguaje",
    descripcion:
      "Clases de Linux online: terminal, permisos, procesos y archivos. Temario de ciclo y universidad.",
    image: logo("linux", "Logo de Linux", "FCC624"),
  },
  {
    slug: "android",
    nombre: "Android",
    grupo: "Lenguaje",
    descripcion:
      "Clases de Android con Kotlin online: actividades, persistencia e interfaces. Temario PMDM y grado.",
    image: logo("android", "Logo de Android", "3DDC84"),
  },
  {
    slug: "flutter",
    nombre: "Flutter",
    grupo: "Lenguaje",
    descripcion:
      "Clases de Flutter y Dart online: widgets, estado y layouts. Temario de ciclo y universidad.",
    image: logo("flutter", "Logo de Flutter", "02569B"),
  },
  {
    slug: "javafx",
    nombre: "JavaFX",
    grupo: "Lenguaje",
    descripcion:
      "Clases de JavaFX online: escenas, controles y eventos. Temario de ciclo y universidad.",
    image: typeMark("javafx", "Marca tipográfica de JavaFX"),
  },
  {
    slug: "react",
    nombre: "React",
    grupo: "Lenguaje",
    descripcion:
      "Clases de React online: componentes, estado y renderizado en el cliente. Temario DAW y grado.",
    image: logo("react", "Logo de React", "61DAFB"),
  },
  {
    slug: "ingles",
    nombre: "Inglés",
    grupo: "Materia",
    descripcion:
      "Clases de inglés técnico online: gramática, vocabulario y comprensión. Temario de ciclo y universidad.",
    image: typeMark("ingles", "Marca tipográfica de Inglés"),
  },
  {
    slug: "espanol",
    nombre: "Español",
    grupo: "Materia",
    descripcion:
      "Clases de lengua española online: comprensión y expresión escrita. Ciclo, universidad y refuerzo.",
    image: typeMark("espanol", "Marca tipográfica de Español"),
  },
  {
    slug: "laboratorio-informatica",
    nombre: "Laboratorio de Informática",
    grupo: "Materia",
    descripcion:
      "Clases de laboratorio de informática online: fuente, memoria y reloj del procesador. Hay simulacro con soluciones.",
    image: typeMark(
      "laboratorio-informatica",
      "Marca tipográfica de Laboratorio de Informática",
    ),
    pdf: {
      etiqueta: "Simulacro de ejercicios con soluciones (PDF)",
      archivo: "simulacro-ejercicios-soluciones.pdf",
    },
  },
  {
    slug: "calidad-software",
    nombre: "Calidad del Software",
    grupo: "Materia",
    descripcion:
      "Clases de Calidad del Software online. Preparación del examen UNED: ISO 9000, ISO 25010, PMBOK, DMAIC, Ishikawa y Pareto, con apuntes y simulacros en esta ficha.",
    image: typeMark(
      "calidad-software",
      "Marca tipográfica de Calidad del Software",
    ),
  },
  {
    slug: "tfg",
    nombre: "TFG",
    grupo: "Materia",
    descripcion:
      "Mentoring de TFG y proyectos similares: diseño, código, despliegue y presentación. Partimos del enunciado o del repo.",
    image: typeMark("tfg", "Marca tipográfica de TFG"),
  },
];

export function getClase(slug: string): Clase | undefined {
  return CLASES.find((clase) => clase.slug === slug);
}

/** YYYY-MM-DD válido para Cal.com / query. */
export function isFechaReserva(value: string | undefined | null): value is string {
  if (!value) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const t = Date.parse(`${value}T12:00:00Z`);
  return Number.isFinite(t);
}

/** Ruta interna de reserva (misma pestaña). Sin clase = evento general. */
export function pathReserva(
  clase?: Pick<Clase, "slug">,
  opts?: { date?: string },
): string {
  const params = new URLSearchParams();
  if (clase) params.set("asignatura", clase.slug);
  if (opts?.date && isFechaReserva(opts.date)) {
    params.set("date", opts.date);
  }
  const q = params.toString();
  return q ? `/clases/reservar?${q}` : "/clases/reservar";
}

/** calLink del embed (usuario/evento), sin dominio. */
export function calLinkReserva(clase?: Pick<Clase, "evento" | "nombre">): string {
  const evento = clase?.evento ?? CAL.eventoGeneral;
  return `${CAL.usuario}/${evento}`;
}

/** URL absoluta de Cal.com (fallback / sin JS). */
export function urlReserva(clase?: Pick<Clase, "evento" | "nombre">): string {
  const link = calLinkReserva(clase);
  if (!clase?.nombre) return `${CAL.baseUrl}/${link}`;
  return `${CAL.baseUrl}/${link}?asignatura=${encodeURIComponent(clase.nombre)}`;
}
