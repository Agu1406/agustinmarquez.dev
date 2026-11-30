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
  /** Por qué entró en el aviso (las horas siempre vienen de slots). */
  fuente: "override" | "slots";
};

const UMBRAL_HORAS_LIBRE = 6;
const DIAS_HORIZONTE = 21;
const MAX_AVISO = 4;
/** Cache alineada con `calFetchJson` (15 min). */
const REVALIDATE_SEG = 900;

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

/** Fechas con override de ventana > umbral (solo señal; no horas a mostrar). */
function fechasOverrideLargos(
  overrides: ScheduleOverride[],
  hoy: string,
  limite: string,
): string[] {
  const dates: string[] = [];
  for (const o of overrides) {
    if (!o.date || o.date < hoy || o.date > limite) continue;
    if (horasEntre(o.startTime, o.endTime) <= UMBRAL_HORAS_LIBRE) continue;
    dates.push(o.date);
  }
  dates.sort((a, b) => a.localeCompare(b));
  return dates;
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

async function computeDiasLibres(): Promise<DiaLibre[]> {
  try {
    const hoy = todayMadridYmd();
    const fin = addDaysYmd(hoy, DIAS_HORIZONTE);

    const [scheduleJson, slotsJson] = await Promise.all([
      calFetchJson<ScheduleResponse>({
        path: `/schedules/${CAL.scheduleId}`,
        apiVersion: "2024-06-11",
      }),
      calFetchJson<SlotsResponse>({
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
      }),
    ]);

    const overrideDates = fechasOverrideLargos(
      scheduleJson?.data?.overrides ?? [],
      hoy,
      fin,
    );
    const horasPorDia = mapaHorasSlots(extractSlotsByDay(slotsJson?.data), hoy, fin);

    const lista: DiaLibre[] = [];
    const usados = new Set<string>();

    for (const date of overrideDates) {
      if (lista.length >= MAX_AVISO) break;
      const horas = horasPorDia.get(date);
      if (horas === undefined || horas <= 0) continue; // lleno o sin slots
      lista.push({
        date,
        label: capitalize(labelFecha(date)),
        horasAprox: horas,
        fuente: "override",
      });
      usados.add(date);
    }

    const ranked = [...horasPorDia.entries()]
      .filter(([date]) => !usados.has(date))
      .map(([date, horas]) => ({ date, horas }))
      .sort((a, b) => b.horas - a.horas || a.date.localeCompare(b.date));

    for (const { date, horas } of ranked) {
      if (lista.length >= MAX_AVISO) break;
      // Rellenar con días claramente por encima del día «normal» (~4 h)
      // salvo que aún no haya al menos 2 entradas
      if (horas <= UMBRAL_HORAS_LIBRE && lista.length >= 2) continue;
      lista.push({
        date,
        label: capitalize(labelFecha(date)),
        horasAprox: horas,
        fuente: "slots",
      });
      usados.add(date);
    }

    // Sin overrides largos: quedarnos con los 2 mejores por slots
    let out = lista;
    if (overrideDates.length === 0 && out.length > 2) {
      out = [...out]
        .sort((a, b) => b.horasAprox - a.horasAprox || a.date.localeCompare(b.date))
        .slice(0, 2);
    }

    out.sort((a, b) => a.date.localeCompare(b.date));
    return out.slice(0, MAX_AVISO);
  } catch (err) {
    console.error("[cal] diasLibres", err);
    return [];
  }
}

const getDiasLibresCached = unstable_cache(computeDiasLibres, ["cal-dias-libres"], {
  revalidate: REVALIDATE_SEG,
  tags: ["cal-dias-libres"],
});

let warnedMissingKey = false;

/**
 * Próximos días libres / con más huecos. Horas = slots libres (restan bookings).
 * Cache 15 min solo si hay API key. Sin clave no se cachea el vacío.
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
