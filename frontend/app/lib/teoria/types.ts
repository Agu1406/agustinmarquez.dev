export type TeoriaNivel = "Principiante" | "Intermedio" | "Avanzado";

export type TeoriaEvaluacion = "EV1" | "EV2" | "EV3";

export type EjercicioDificultad = "Fácil" | "Medio" | "Difícil";

/** Bloque de contenido dentro de un tema (sin Markdown en runtime). */
export type TeoriaBloque =
  | { kind: "p"; texto: string }
  | { kind: "h3"; texto: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "code"; archivo?: string; codigo: string }
  | { kind: "nota"; titulo: string; texto: string }
  | { kind: "tabla"; caption?: string; columnas: string[]; filas: string[][] }
  | { kind: "figura"; src: string; alt: string; pie: string }
  | {
      kind: "ejercicio";
      titulo: string;
      dificultad: EjercicioDificultad;
      enunciado: string;
      entrada?: string;
      salida?: string;
      solucion: string;
    };

export type TeoriaTema = {
  slug: string;
  orden: number;
  titulo: string;
  resumen: string;
  nivel: TeoriaNivel;
  /** Minutos de lectura orientativos. */
  lecturaMin: number;
  /** Evaluación del centro, si el temario va partido así. */
  evaluacion?: TeoriaEvaluacion;
  /** Unidad de trabajo, por ejemplo "UT1 · Elementos de un programa". */
  unidad?: string;
  bloques: readonly TeoriaBloque[];
};

/** Resultado de aprendizaje (o ítem de alcance) por evaluación. */
export type TeoriaRaItem = {
  codigo: string;
  titulo: string;
  cubre: string;
};

/** Copy de una evaluación (EV1–EV3) cuando el temario va partido así. */
export type TeoriaEvaluacionMeta = {
  titulo: string;
  resumen: string;
  ras: readonly TeoriaRaItem[];
  /** PDF de estudio servido en /clases/<slug>/<archivo>. */
  pdf?: { etiqueta: string; archivo: string };
};

export type TeoriaTemario = {
  slug: string;
  titulo: string;
  descripcion: string;
  /** Si existe, la ficha usa mapa EV + Para quién + consulta (layout flagship). */
  evaluaciones?: Partial<Record<TeoriaEvaluacion, TeoriaEvaluacionMeta>>;
  /** H2 SEO del bloque de alcance (opcional). */
  alcanceTitulo?: string;
  /** Lead corto bajo el H2 de alcance (opcional). */
  alcanceLead?: string;
  temas: readonly TeoriaTema[];
};
