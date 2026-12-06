import type { TeoriaEvaluacion } from "./types";

/** Copy fijo de alcance por evaluación (alineado con material/java/README.md). */
export const JAVA_EVALUACIONES: Record<
  TeoriaEvaluacion,
  { titulo: string; resumen: string }
> = {
  EV1: {
    titulo: "Fundamentos (RA1–RA3)",
    resumen:
      "JVM y JDK, tipos, control de flujo, métodos, String y envolventes.",
  },
  EV2: {
    titulo: "POO y colecciones (RA4–RA6)",
    resumen:
      "Arrays, ArrayList y mapas, clases, excepciones, ficheros e interfaces básicas.",
  },
  EV3: {
    titulo: "Avanzado y persistencia (RA7–RA9)",
    resumen:
      "Herencia, polimorfismo, JDBC, bases de datos y programación funcional.",
  },
};
