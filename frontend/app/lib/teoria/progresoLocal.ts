/** Progreso del temario Java solo en el dispositivo (localStorage). */

export const PROGRESO_JAVA_KEY = "agustinmarquez.dev:java-progreso:v1";

export type ProgresoEstado = "unset" | "learning" | "done";

export type ProgresoMapa = Record<string, Exclude<ProgresoEstado, "unset">>;

const ESTADOS_GUARDABLES = new Set<string>(["learning", "done"]);

function puedeUsarStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

export function leerProgreso(): ProgresoMapa {
  if (!puedeUsarStorage()) return {};
  try {
    const raw = window.localStorage.getItem(PROGRESO_JAVA_KEY);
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

export function escribirProgreso(mapa: ProgresoMapa): void {
  if (!puedeUsarStorage()) return;
  try {
    if (Object.keys(mapa).length === 0) {
      window.localStorage.removeItem(PROGRESO_JAVA_KEY);
      return;
    }
    window.localStorage.setItem(PROGRESO_JAVA_KEY, JSON.stringify(mapa));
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
  if (actual === "unset") return "Marcar como en curso";
  if (actual === "learning") return "Marcar como hecho";
  return "Marcar como no visto";
}

export function labelEstado(estado: ProgresoEstado): string {
  if (estado === "learning") return "En curso";
  if (estado === "done") return "Hecho";
  return "No visto";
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
