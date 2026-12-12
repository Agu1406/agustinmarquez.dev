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
    "Clases particulares de programación online desde Madrid: Grado Superior, universidad y TFG. Lenguajes, móvil, bases de datos y materias de apoyo. Java trae apuntes, tests y práctica; el resto según cada ficha. Reserva en la asignatura (o TFG). Si no ves la tuya, elige TFG o la más cercana.",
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
    a: "Pulsa el botón Reservar en la asignatura que toque (o en TFG). Los logos solo identifican; no son el botón. También sirve la barra inferior del móvil o WhatsApp.",
  },
  {
    q: "¿Qué pasa con las clases que ya teníamos acordadas?",
    a: "Siguen en pie. La web es para reservar horas nuevas; lo ya quedado por WhatsApp u otro canal no se cancela al usar el calendario.",
  },
  {
    q: "¿Cuál es el horario?",
    a: "La base habitual es por la mañana (hora de Madrid). Algunos días hay más horas, también por la tarde: salen en la página de reserva bajo «Días con más huecos». Si acabas de ver un hueco nuevo y no aparece, recarga en unos minutos.",
  },
  {
    q: "¿Qué elijo si no veo mi asignatura?",
    a: "Elige TFG si es proyecto fin de grado o similar, o la materia más cercana del catálogo. En la reserva queda como etiqueta; el contenido de la clase lo adaptamos.",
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
    a: "El precio se concreta al reservar o por WhatsApp; no hay tarifas publicadas en la web.",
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
      "Profesor particular de Java: clases online desde Madrid, teoría y práctica del módulo Programación (LOE 0485) para DAM/DAW y universidad. Objetos, colecciones e interfaces con enunciados de clase y de examen; apuntes, tests y modo examen en esta ficha.",
    image: logo("java", "Pictograma de taza (Java)", "ED8B00"),
  },
  {
    slug: "python",
    nombre: "Python",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de Python para ciclo y universidad: sintaxis, estructuras y funciones. Los ejercicios siguen el mismo mapa que en Java para no empezar de cero. Ideal si ya programas en otro lenguaje o empiezas aquí.",
    image: logo("python", "Logo de Python", "3776AB"),
  },
  {
    slug: "c",
    nombre: "C",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de C de Grado Superior y grado: tipos, control de flujo, cadenas y tipos compuestos. Compilas, depuras y entiendes la memoria a bajo nivel. Sirve de base clara para C++ y sistemas.",
    image: logo("c", "Logo del lenguaje C", "A8B9CC"),
  },
  {
    slug: "cpp",
    nombre: "C++",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de C++ y la STL a nivel de ciclo y universitario: clases, contenedores e iteradores. Mismo ritmo de clase que el resto de la familia C. Enfocamos lo que pide el temario, no frameworks raros.",
    image: logo("cpp", "Logo de C++", "00599C"),
  },
  {
    slug: "csharp",
    nombre: "C#",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de C# y .NET para Grado Superior y universidad: tipos, sintaxis y ejercicios. El mapa de clase espeja el de programación para que no se te mezcle con Java o C++. Útil para examen y para proyectos simples.",
    image: logo("csharp", "Logo de C# / .NET", "512BD4"),
  },
  {
    slug: "javascript",
    nombre: "JavaScript",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de JavaScript en el navegador, nivel ciclo y grado: el lenguaje, el DOM y eventos. Sin marco de moda: primero lo que el motor hace de verdad. Luego encajas cualquier librería con más criterio.",
    image: logo("javascript", "Logo de JavaScript", "F7DF1E"),
  },
  {
    slug: "php",
    nombre: "PHP",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de PHP en el servidor para DAW y temario universitario: formularios, sesión y el ciclo petición-respuesta. Ves cómo llega el dato, cómo se valida y cómo se responde. Pensado para clase y para páginas reales pequeñas.",
    image: logo("php", "Logo de PHP", "777BB4"),
  },
  {
    slug: "sql",
    nombre: "SQL",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de SQL a nivel de Grado Superior y universitario: consultas, claves y el modelo relacional. Enunciados tipo examen y consultas que puedes probar. Dejas de memorizar y empiezas a plantear el JOIN con sentido.",
    image: logo("sql", "Logo de MySQL (referencia SQL)", "4479A1"),
  },
  {
    slug: "linux",
    nombre: "Linux",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de Linux para ciclo y universidad: terminal, permisos, procesos y el sistema de archivos. Comandos con propósito, no listas para copiar. Sirve para clase, prácticas y el día a día en el PC.",
    image: logo("linux", "Logo de Linux", "FCC624"),
  },
  {
    slug: "android",
    nombre: "Android",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de Android con Kotlin a nivel de Grado Superior (PMDM) y prácticas de grado: actividades, persistencia e interfaces. Montamos pantallas que se pueden ejecutar. Sin perder el hilo del lenguaje.",
    image: logo("android", "Logo de Android", "3DDC84"),
  },
  {
    slug: "flutter",
    nombre: "Flutter",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de Flutter y Dart para ciclo y universitario: widgets, estado y layouts. La otra rama del temario móvil, con los mismos hábitos de clase. Vas del widget vacío a una pantalla que se entiende.",
    image: logo("flutter", "Logo de Flutter", "02569B"),
  },
  {
    slug: "javafx",
    nombre: "JavaFX",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de interfaces en Java con JavaFX, nivel Grado Superior y prácticas universitarias: escenas, controles y eventos. Conectas lo que ya sabes de Java con una UI visible. Útil para demos de escritorio.",
    image: typeMark("javafx", "Marca tipográfica de JavaFX"),
  },
  {
    slug: "react",
    nombre: "React",
    grupo: "Lenguaje",
    descripcion:
      "Teoría y práctica de React para DAW y grado: componentes, estado y el renderizado en el cliente. Empezamos por lo mínimo que hace falta para no ahogarte en el ecosistema. Luego amplías con criterio.",
    image: logo("react", "Logo de React", "61DAFB"),
  },
  {
    slug: "ingles",
    nombre: "Inglés",
    grupo: "Materia",
    descripcion:
      "Teoría y práctica de inglés técnico de ciclo y universidad: gramática, vocabulario y comprensión. Textos y ejercicios pensados para clase y examen. El objetivo es leer y escribir lo que pide la asignatura, no relleno genérico.",
    image: typeMark("ingles", "Marca tipográfica de Inglés"),
  },
  {
    slug: "algebra",
    nombre: "Álgebra",
    grupo: "Materia",
    descripcion:
      "Teoría y práctica de álgebra universitaria y de apoyo a informática: matrices, sistemas y lo que pide el grado. Resolvemos a mano y comprobamos el razonamiento. Menos trucos de calculadora, más método.",
    image: typeMark("algebra", "Marca tipográfica de Álgebra"),
  },
  {
    slug: "calculo",
    nombre: "Cálculo",
    grupo: "Materia",
    descripcion:
      "Teoría y práctica de cálculo a nivel universitario: límites, derivadas e integrales. Enunciados de examen y pasos claros en la pizarra. Sirve para aprobar y para no perder el hilo en asignaturas siguientes.",
    image: typeMark("calculo", "Marca tipográfica de Cálculo"),
  },
  {
    slug: "laboratorio-informatica",
    nombre: "Laboratorio de Informática",
    grupo: "Materia",
    descripcion:
      "Teoría y práctica de laboratorio de Grado Superior y apoyo universitario: fuente, bases, unidades, memoria y reloj del procesador. Hay simulacro con soluciones para contrastar. Ideal antes del examen de la parte de desarrollo.",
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
    slug: "tfg",
    nombre: "TFG",
    grupo: "Materia",
    descripcion:
      "Mentoring de trabajo fin de grado y proyectos similares: dudas de diseño, código, despliegue y cómo presentar lo que ya tienes. No hay temario cerrado: venimos del enunciado o del repo. Ideal si no encajas en una asignatura del catálogo.",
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
