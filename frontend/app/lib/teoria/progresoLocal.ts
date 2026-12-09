/** Progreso del temario por asignatura solo en el dispositivo (localStorage). */

export function progresoStorageKey(asignaturaSlug: string): string {
  return `agustinmarquez.dev:${asignaturaSlug}-progreso:v1`;
}

/** @deprecated Usa progresoStorageKey("java"); se mantiene por copy en /cookies. */
export const PROGRESO_JAVA_KEY = progresoStorageKey("java");

export type ProgresoEstado = "unset" | "learning" | "done";

export type ProgresoMapa = Record<string, Exclude<ProgresoEstado, "unset">>;

const ESTADOS_GUARDABLES = new Set<string>(["learning", "done"]);

function puedeUsarStorage(): boolean {
  return (
    typeof window !== "undefined" && typeof window.localStorage !== "undefined"
  );
}

export function leerProgreso(asignaturaSlug: string): ProgresoMapa {
  if (!puedeUsarStorage()) return {};
  try {
    const raw = window.localStorage.getItem(progresoStorageKey(asignaturaSlug));
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const out: ProgresoMapa = {};
    for (const [slug, valor] of Object.entries(parsed)) {
      if (typeof slug === "string" && ESTADOS_GUARDABLES.has(String(valor))) {
        out[slug] = valor as "learning" | "done";
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function escribirProgreso(
  asignaturaSlug: string,
  mapa: ProgresoMapa,
): void {
  if (!puedeUsarStorage()) return;
  const key = progresoStorageKey(asignaturaSlug);
  try {
    if (Object.keys(mapa).length === 0) {
      window.localStorage.removeItem(key);
      return;
    }
    window.localStorage.setItem(key, JSON.stringify(mapa));
  } catch {
    /* cuota / modo privado */
  }
}

export function getEstado(
  mapa: ProgresoMapa,
  slug: string,
): ProgresoEstado {
  return mapa[slug] ?? "unset";
}

export function setEstadoEnMapa(
  mapa: ProgresoMapa,
  slug: string,
  estado: ProgresoEstado,
): ProgresoMapa {
  const next = { ...mapa };
  if (estado === "unset") {
    delete next[slug];
  } else {
    next[slug] = estado;
  }
  return next;
}

export function cicloEstado(actual: ProgresoEstado): ProgresoEstado {
  if (actual === "unset") return "learning";
  if (actual === "learning") return "done";
  return "unset";
}

export function labelCiclo(actual: ProgresoEstado): string {
  if (actual === "unset") return "Pasar a en progreso";
  if (actual === "learning") return "Pasar a completado";
  return "Pasar a pendiente";
}

export function labelEstado(estado: ProgresoEstado): string {
  if (estado === "learning") return "En progreso";
  if (estado === "done") return "Completado";
  return "Pendiente";
}

export function contarProgreso(
  slugs: readonly string[],
  mapa: ProgresoMapa,
): { hechos: number; enCurso: number; porVer: number; total: number } {
  let hechos = 0;
  let enCurso = 0;
  for (const slug of slugs) {
    const e = getEstado(mapa, slug);
    if (e === "done") hechos += 1;
    else if (e === "learning") enCurso += 1;
  }
  const total = slugs.length;
  return { hechos, enCurso, porVer: total - hechos - enCurso, total };
}

/** Agregado para nodo UT: todos done → done; algún learning → learning; si no → unset. */
export function estadoAgregado(
  slugs: readonly string[],
  mapa: ProgresoMapa,
): ProgresoEstado {
  if (slugs.length === 0) return "unset";
  let hechos = 0;
  let enCurso = 0;
  for (const slug of slugs) {
    const e = getEstado(mapa, slug);
    if (e === "done") hechos += 1;
    else if (e === "learning") enCurso += 1;
  }
  if (hechos === slugs.length) return "done";
  if (enCurso > 0) return "learning";
  return "unset";
}
