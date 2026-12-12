/**
 * Validación de adjuntos del formulario de consulta (servidor).
 */

export const CONSULTA_MAX_BYTES = 3 * 1024 * 1024;
export const CONSULTA_ALLOWED_EXT = new Set([".pdf", ".zip"]);
export const CONSULTA_ALLOWED_MIME = new Set([
  "application/pdf",
  "application/zip",
  "application/x-zip-compressed",
  "application/octet-stream",
]);

export function extOf(name: string): string {
  const i = name.lastIndexOf(".");
  return i >= 0 ? name.slice(i).toLowerCase() : "";
}

/** PDF (%PDF) o ZIP (firma PK). */
export function matchesMagicBytes(buffer: Buffer, ext: string): boolean {
  if (buffer.length < 4) return false;
  if (ext === ".pdf") {
    return buffer.subarray(0, 4).toString("ascii") === "%PDF";
  }
  if (ext === ".zip") {
    const b0 = buffer[0];
    const b1 = buffer[1];
    const b2 = buffer[2];
    const b3 = buffer[3];
    if (b0 !== 0x50 || b1 !== 0x4b) return false;
    return (
      (b2 === 0x03 && b3 === 0x04) ||
      (b2 === 0x05 && b3 === 0x06) ||
      (b2 === 0x07 && b3 === 0x08)
    );
  }
  return false;
}
