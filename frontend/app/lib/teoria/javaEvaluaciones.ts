import type { TeoriaEvaluacion, TeoriaEvaluacionMeta } from "./types";

/** Copy fijo de alcance por evaluación (alineado con material/java/README.md y BOE). */
export const JAVA_EVALUACIONES: Record<TeoriaEvaluacion, TeoriaEvaluacionMeta> =
  {
    EV1: {
      titulo: "Fundamentos (RA1–RA3)",
      resumen:
        "JVM y JDK, tipos, control de flujo, métodos, String y envolventes.",
      ras: [
        {
          codigo: "RA1",
          titulo: "Reconoce la estructura de un programa informático",
          cubre:
            "JVM y JDK, sintaxis, tipos primitivos, casteo, comentarios y estilo.",
        },
        {
          codigo: "RA2",
          titulo:
            "Escribe y prueba programas sencillos aplicando fundamentos de POO",
          cubre:
            "String, envolventes (Integer, parseInt, valueOf) y primera clase simple.",
        },
        {
          codigo: "RA3",
          titulo: "Escribe y depura código usando estructuras de control",
          cubre:
            "Operadores, if/else, switch, bucles (for, while, do-while), métodos y sobrecarga.",
        },
      ],
    },
    EV2: {
      titulo: "POO y colecciones (RA4–RA6)",
      resumen:
        "Arrays, ArrayList y mapas, clases, excepciones, ficheros e interfaces básicas.",
      pdf: {
        etiqueta: "Chuletario (PDF)",
        archivo: "madrid-agustinmarquezdev-java-ev2-chuletario.pdf",
      },
      ras: [
        {
          codigo: "RA4",
          titulo: "Desarrolla programas organizados en clases (POO)",
          cubre:
            "Clases, constructores, encapsulamiento, static, instancias y métodos.",
        },
        {
          codigo: "RA5",
          titulo: "Realiza operaciones de entrada/salida con librerías del lenguaje",
          cubre:
            "try/catch/finally, throw/throws, ficheros de texto (java.io, NIO) y GUI básica.",
        },
        {
          codigo: "RA6",
          titulo: "Manipula información con tipos avanzados de datos",
          cubre:
            "Arrays 1D y 2D, ArrayList, HashMap, HashSet, recorridos, genéricos y regex.",
        },
      ],
    },
    EV3: {
      titulo: "Avanzado y persistencia (RA7–RA9)",
      resumen:
        "Herencia, polimorfismo, JDBC, bases de datos y programación funcional.",
      ras: [
        {
          codigo: "RA7",
          titulo: "Aplica características avanzadas de lenguajes OO y entorno",
          cubre:
            "Herencia, override, clases abstractas, polimorfismo, interfaces, Comparable, streams y programación funcional.",
        },
        {
          codigo: "RA8",
          titulo: "Utiliza bases de datos orientadas a objetos para persistencia",
          cubre: "JDBC, modelo de datos, DAO y capas de persistencia en BD.",
        },
        {
          codigo: "RA9",
          titulo:
            "Gestiona información en bases de datos con integridad y consistencia",
          cubre:
            "Transacciones, integridad referencial y consistencia en operaciones con BD.",
        },
      ],
    },
  };
