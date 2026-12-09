import type { TeoriaEvaluacion, TeoriaEvaluacionMeta } from "./types";

/** Alcance por evaluación (alineado con material/python/README.md y RD 566/2024). */
export const PYTHON_EVALUACIONES: Record<
  TeoriaEvaluacion,
  TeoriaEvaluacionMeta
> = {
  EV1: {
    titulo: "Fundamentos (UT1–UT3)",
    resumen: "Sintaxis, control de flujo, funciones y strings.",
    ras: [
      {
        codigo: "UT1",
        titulo: "Fundamentos de Python",
        cubre: "Entorno, tipos, print/input y estilo de aula.",
      },
      {
        codigo: "UT2",
        titulo: "Control de flujo y funciones",
        cubre: "if/elif/else, bucles, def, parámetros y validación de entrada.",
      },
      {
        codigo: "UT3",
        titulo: "Strings",
        cubre: "Índices, inmutabilidad, métodos, f-strings y join.",
      },
    ],
  },
  EV2: {
    titulo: "Colecciones y POO (UT4–UT5)",
    resumen: "Listas, tuplas, dicts, NumPy/pandas intro, POO, excepciones e I/O.",
    ras: [
      {
        codigo: "UT4",
        titulo: "Colecciones y datos",
        cubre: "list, tuple, dict; intro NumPy/pandas cuando el temario lo pide.",
      },
      {
        codigo: "UT5",
        titulo: "POO, excepciones e I/O",
        cubre: "Clases, try/except, ficheros de texto y casos de examen.",
      },
    ],
  },
  EV3: {
    titulo: "Avanzado (UT6–UT9)",
    resumen: "Herencia/ABC, SQLite, Flask intro y programación funcional.",
    ras: [
      {
        codigo: "UT6",
        titulo: "POO avanzada",
        cubre: "Herencia, polimorfismo y clases abstractas (ABC).",
      },
      {
        codigo: "UT7",
        titulo: "Persistencia",
        cubre: "SQLite y acceso a datos desde Python.",
      },
      {
        codigo: "UT8",
        titulo: "Frameworks web",
        cubre: "Flask básico: rutas y respuestas.",
      },
      {
        codigo: "UT9",
        titulo: "Programación funcional",
        cubre: "Lambdas, map/filter y patrones tipo stream en Python.",
      },
    ],
  },
};
