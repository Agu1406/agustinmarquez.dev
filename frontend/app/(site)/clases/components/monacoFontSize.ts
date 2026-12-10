/**
 * Preferencia compartida de tamaño de fuente en editores Monaco del sitio.
 *
 * @author Agu1406
 * @since 08/12/2026
 * @version 1.0.0
 */
export const MONACO_FONT_KEY = "s-monaco-font-size";
export const MONACO_FONT_BASE = 14;
export const MONACO_FONT_MIN = 12;
export const MONACO_FONT_MAX = 20;
export const MONACO_FONT_STEP = 1;

export function lineHeightFor(fontSize: number): number {
  return Math.round(fontSize * 1.35);
}

export function acotarFontSize(px: number): number {
  return Math.min(MONACO_FONT_MAX, Math.max(MONACO_FONT_MIN, Math.round(px)));
}

export function leerFontSize(): number {
  if (typeof window === "undefined") return MONACO_FONT_BASE;
  try {
    const raw = window.localStorage.getItem(MONACO_FONT_KEY);
    if (raw == null) return MONACO_FONT_BASE;
    const n = Number(raw);
    if (!Number.isFinite(n)) return MONACO_FONT_BASE;
    return acotarFontSize(n);
  } catch {
    return MONACO_FONT_BASE;
  }
}

export function guardarFontSize(px: number): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(MONACO_FONT_KEY, String(acotarFontSize(px)));
  } catch {
    /* private mode / quota */
  }
}
