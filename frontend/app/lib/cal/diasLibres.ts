import { unstable_cache } from "next/cache";
import { CAL } from "../site";
import { calFetchJson, getCalApiKey } from "./client";

export type DiaLibre = {
  /** YYYY-MM-DD en Europe/Madrid */
  date: string;
  /** Etiqueta legible, p. ej. «lunes 30 de noviembre». */
  label: string;
  /** Horas libres reservables (suma de slots; restan bookings). */
  horasAprox: number;
  /** Origen de las horas (siempre slots libres de la API). */
  fuente: "override" | "slots";
};

/** Horizonte de slots para rellenar tras la semana actual. */
const DIAS_HORIZONTE = 60;
/** Días a listar en el aviso. */
const MAX_AVISO = 4;
/** Cache alineada con `calFetchJson` (15 min). */
const REVALIDATE_SEG = 900;

type SlotPoint = { start: string; end?: string };
type SlotsByDay = Record<string, SlotPoint[]>;

type SlotsResponse = {
  status?: string;
  data?: SlotsByDay | { slots?: SlotsByDay };
};

function todayMadridYmd(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CAL.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function addDaysYmd(ymd: string, days: number): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

/** Lunes (YYYY-MM-DD) de la semana civil que contiene `ymd`. */
function startOfWeekMonday(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12));
  const dow = dt.getUTCDay(); // 0 = domingo … 6 = sábado
  const sinceMon = (dow + 6) % 7;
  dt.setUTCDate(dt.getUTCDate() - sinceMon);
  return dt.toISOString().slice(0, 10);
}

/** Domingo de la misma semana. */
function endOfWeekSunday(ymd: string): string {
  return addDaysYmd(startOfWeekMonday(ymd), 6);
}

function labelFecha(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d, 12));
  return new Intl.DateTimeFormat("es-ES", {
    timeZone: "UTC",
    weekday: "long",
    day: "2-digit",
    month: "long",
  }).format(dt);
}

function capitalize(s: string): string {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function isSlotsByDay(value: unknown): value is SlotsByDay {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  if ("slots" in value) return false;
  return true;
}

function extractSlotsByDay(data: SlotsResponse["data"]): SlotsByDay {
  if (!data || typeof data !== "object" || Array.isArray(data)) return {};
  if ("slots" in data) {
    return isSlotsByDay(data.slots) ? data.slots : {};
  }
  return isSlotsByDay(data) ? data : {};
}

function horasDeSlots(slots: SlotPoint[]): number {
  let minutos = 0;
  for (const slot of slots) {
    if (slot.start && slot.end) {
      const a = Date.parse(slot.start);
      const b = Date.parse(slot.end);
      if (Number.isFinite(a) && Number.isFinite(b) && b > a) {
        minutos += (b - a) / 60000;
        continue;
      }
    }
    // Sin end: cada hueco ≈ duración del evento (60 min)
    minutos += 60;
  }
  return Math.round((minutos / 60) * 10) / 10;
}

/** Mapa fecha → horas libres según /slots. */
function mapaHorasSlots(byDay: SlotsByDay, hoy: string, fin: string): Map<string, number> {
  const map = new Map<string, number>();
  for (const [date, slots] of Object.entries(byDay)) {
    if (!Array.isArray(slots) || slots.length === 0) continue;
    if (date < hoy || date > fin) continue;
    const horas = horasDeSlots(slots);
    if (horas > 0) map.set(date, horas);
  }
  return map;
}

type Candidato = { date: string; horas: number };

/** Más horas primero; empate → fecha más cercana. */
function rankByHoras(candidatos: Candidato[]): Candidato[] {
  return [...candidatos].sort(
    (a, b) => b.horas - a.horas || a.date.localeCompare(b.date),
  );
}

function toDiaLibre(c: Candidato): DiaLibre {
  return {
    date: c.date,
    label: capitalize(labelFecha(c.date)),
    horasAprox: c.horas,
    fuente: "slots",
  };
}

async function computeDiasLibres(): Promise<DiaLibre[]> {
  try {
    const hoy = todayMadridYmd();
    const fin = addDaysYmd(hoy, DIAS_HORIZONTE);
    const weekStart = startOfWeekMonday(hoy);
    const weekEnd = endOfWeekSunday(hoy);

    const slotsJson = await calFetchJson<SlotsResponse>({
      path: "/slots",
      apiVersion: "2024-09-04",
      searchParams: {
        eventTypeId: CAL.eventTypeId,
        start: hoy,
        end: fin,
        timeZone: CAL.timeZone,
        format: "range",
        duration: 60,
      },
    });

    const horasPorDia = mapaHorasSlots(extractSlotsByDay(slotsJson?.data), hoy, fin);
    const candidatos: Candidato[] = [...horasPorDia.entries()].map(([date, horas]) => ({
      date,
      horas,
    }));

    const estaSemana = rankByHoras(
      candidatos.filter((c) => c.date >= weekStart && c.date <= weekEnd),
    );
    const despues = rankByHoras(candidatos.filter((c) => c.date > weekEnd));

    const elegidos: Candidato[] = [];
    for (const c of estaSemana) {
      if (elegidos.length >= MAX_AVISO) break;
      elegidos.push(c);
    }
    for (const c of despues) {
      if (elegidos.length >= MAX_AVISO) break;
      elegidos.push(c);
    }

    return elegidos
      .map(toDiaLibre)
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, MAX_AVISO);
  } catch (err) {
    console.error("[cal] diasLibres", err);
    return [];
  }
}

const getDiasLibresCached = unstable_cache(computeDiasLibres, ["cal-dias-libres-v2"], {
  revalidate: REVALIDATE_SEG,
  tags: ["cal-dias-libres"],
});

let warnedMissingKey = false;

/**
 * Días con más huecos: primero la semana actual (lun–dom), luego el horizonte.
 * Horas = slots libres (restan bookings). Cache 15 min si hay API key.
 */
export async function getDiasLibres(): Promise<DiaLibre[]> {
  if (!getCalApiKey()) {
    if (process.env.NODE_ENV === "production" && !warnedMissingKey) {
      warnedMissingKey = true;
      console.warn(
        "[cal] CAL_API_KEY ausente: el aviso de días libres será genérico. Define la variable en el hosting y redeploy.",
      );
    }
    return [];
  }
  return getDiasLibresCached();
}
