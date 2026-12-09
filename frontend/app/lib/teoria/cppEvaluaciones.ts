import type { TeoriaEvaluacion, TeoriaEvaluacionMeta } from "./types";

/** Alcance por evaluación (alineado con material/cpp/README.md). */
export const CPP_EVALUACIONES: Record<TeoriaEvaluacion, TeoriaEvaluacionMeta> = {
  EV1: {
    titulo: "Fundamentos C++ (UT1–UT4)",
    resumen:
      "Compilador g++, tipos, control de flujo, strings, enum/struct y referencias.",
    ras: [
      {
        codigo: "UT1",
        titulo: "Fundamentos y entorno",
        cubre: "g++ C++17, iostream, main, tipos básicos y estilo de aula.",
      },
      {
        codigo: "UT2",
        titulo: "Control de flujo y funciones",
        cubre: "if/else, switch, bucles, funciones y sobrecarga ligera.",
      },
      {
        codigo: "UT3",
        titulo: "Strings",
        cubre: "std::string, índices, métodos y entrada/salida de texto.",
      },
      {
        codigo: "UT4",
        titulo: "Tipos compuestos",
        cubre: "enum, struct, referencias (&) y casts básicos.",
      },
    ],
  },
  EV2: {
    titulo: "Memoria, colecciones y POO (UT3–UT5)",
    resumen:
      "Punteros y new/delete, arrays/vector/map/set, clases, excepciones e I/O.",
    ras: [
      {
        codigo: "UT3*",
        titulo: "Punteros y memoria",
        cubre: "*, new, delete[], arrays dinámicos (después de arrays estáticos).",
      },
      {
        codigo: "UT4*",
        titulo: "Colecciones STL",
        cubre: "array, vector, map, set y recorridos típicos de clase.",
      },
      {
        codigo: "UT5",
        titulo: "POO, excepciones e I/O",
        cubre: "clases, constructores, try/catch y ficheros de texto.",
      },
    ],
  },
  EV3: {
    titulo: "Avanzado (UT6–UT9)",
    resumen: "Herencia, persistencia STL, intro SDL y lambdas/algoritmos.",
    ras: [
      {
        codigo: "UT6",
        titulo: "POO avanzada",
        cubre: "Herencia, override y polimorfismo básico.",
      },
      {
        codigo: "UT7",
        titulo: "Persistencia y STL",
        cubre: "Ficheros y uso de contenedores/algoritmos de la biblioteca.",
      },
      {
        codigo: "UT8",
        titulo: "Frameworks (SDL)",
        cubre: "Introducción a SDL como práctica de entorno gráfico.",
      },
      {
        codigo: "UT9",
        titulo: "Programación funcional ligera",
        cubre: "Lambdas y algoritmos STL de uso frecuente en examen.",
      },
    ],
  },
};
