/** Colapsa espacios y saltos de línea en una sola línea de texto. */
export function unaLinea(texto: string): string {
  return texto.replace(/\s+/g, " ").trim();
}
