import { unstable_cache } from "next/cache";
import { CAL } from "../site";
import { calFetchJson, getCalApiKey } from "./client";

export type DiaLibre = {
  /** YYYY-MM-DD en Europe/Madrid */
  date: string;
  /** Etiqueta legible, p. ej. «lunes 30 de noviembre». */
  label: string;
  /** Horas aproximadas de ventana o de huecos. */
  horasAprox: number;
  /** Origen del dato. */
  fuente: "override" | "slots";
};

const UMBRAL_HORAS_LIBRE = 6;
const DIAS_HORIZONTE = 21;
const MAX_AVISO = 4;

type ScheduleOverride = {
  date: string;
  startTime: string;
  endTime: string;
};

type ScheduleResponse = {
  status?: string;
  data?: {
    id?: number;
    timeZone?: string;
    overrides?: ScheduleOverride[];
    availability?: { days?: string[]; startTime?: string; endTime?: string }[];
  };
};

type SlotPoint = { start: string; end?: string };
type SlotsByDay = Record<string, SlotPoint[]>;

type SlotsResponse = {
  status?: string;
  data?: SlotsByDay | { slots?: SlotsByDay };
};

function parseHm(hm: string): number {
  const [h, m] = hm.split(":").map((n) => Number(n));
  if (!Number.isFinite(h) || !Number.isFinite(m)) return 0;
  return h * 60 + m;
}

function horasEntre(startTime: string, endTime: string): number {
  const mins = Math.max(0, parseHm(endTime) - parseHm(startTime));
  return Math.round((mins / 60) * 10) / 10;
}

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

async function fetchOverridesLargos(): Promise<DiaLibre[]> {
  const json = await calFetchJson<ScheduleResponse>({
    path: `/schedules/${CAL.scheduleId}`,
    apiVersion: "2024-06-11",
  });
  const overrides = json?.data?.overrides ?? [];
  const hoy = todayMadridYmd();
  const limite = addDaysYmd(hoy, DIAS_HORIZONTE);
  const out: DiaLibre[] = [];

  for (const o of overrides) {
    if (!o.date || o.date < hoy || o.date > limite) continue;
    const horas = horasEntre(o.startTime, o.endTime);
    if (horas <= UMBRAL_HORAS_LIBRE) continue;
    out.push({
      date: o.date,
      label: capitalize(labelFecha(o.date)),
      horasAprox: horas,
      fuente: "override",
    });
  }

  out.sort((a, b) => a.date.localeCompare(b.date));
  return out;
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

async function fetchTopPorSlots(excluir: Set<string>): Promise<DiaLibre[]> {
  const hoy = todayMadridYmd();
  const fin = addDaysYmd(hoy, DIAS_HORIZONTE);

  const json = await calFetchJson<SlotsResponse>({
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

  const byDay = extractSlotsByDay(json?.data);
  const ranked: DiaLibre[] = [];

  for (const [date, slots] of Object.entries(byDay)) {
    if (!Array.isArray(slots) || slots.length === 0) continue;
    if (excluir.has(date)) continue;
    if (date < hoy || date > fin) continue;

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

    const horas = Math.round((minutos / 60) * 10) / 10;
    if (horas <= 0) continue;
    ranked.push({
      date,
      label: capitalize(labelFecha(date)),
      horasAprox: horas,
      fuente: "slots",
    });
  }

  ranked.sort((a, b) => b.horasAprox - a.horasAprox || a.date.localeCompare(b.date));
  return ranked;
}

async function computeDiasLibres(): Promise<DiaLibre[]> {
  try {
    const overrides = await fetchOverridesLargos();
    const excluir = new Set(overrides.map((d) => d.date));
    let lista = [...overrides];

    if (lista.length < 2) {
      const porSlots = await fetchTopPorSlots(excluir);
      for (const d of porSlots) {
        if (lista.length >= MAX_AVISO) break;
        // Solo rellenar con días claramente por encima del día «normal» (~4 h)
        if (d.horasAprox <= UMBRAL_HORAS_LIBRE && lista.length >= 2) continue;
        lista.push(d);
      }
      // Si aún no hay overrides y solo slots, quedarnos con los 2 mejores
      if (overrides.length === 0 && lista.length > 2) {
        lista = lista.slice(0, 2);
      }
    }

    lista.sort((a, b) => a.date.localeCompare(b.date));
    return lista.slice(0, MAX_AVISO);
  } catch (err) {
    console.error("[cal] diasLibres", err);
    return [];
  }
}

const getDiasLibresCached = unstable_cache(computeDiasLibres, ["cal-dias-libres"], {
  revalidate: 3600,
  tags: ["cal-dias-libres"],
});

let warnedMissingKey = false;

/**
 * Próximos días libres / con más huecos. Cache 1 h solo si hay API key.
 * Sin clave no se cachea el vacío (evita congelar el aviso genérico en prod/SSG).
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
