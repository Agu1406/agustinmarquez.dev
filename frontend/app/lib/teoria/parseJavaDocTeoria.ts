export type ExplicacionTeoria = {
  objetivo: string;
  bullets: string[];
  parrafos: string[];
};

const VACIA: ExplicacionTeoria = {
  objetivo: "",
  bullets: [],
  parrafos: [],
};

function stripTags(s: string): string {
  return s
    .replace(/\{@code\s+([^}]+)\}/g, "$1")
    .replace(/\{@link\s+[^}]+\}/g, "");
}

function stripInline(s: string): string {
  return stripTags(s).replace(/\s+/g, " ").trim();
}

function esBloqueComandos(lineas: string[]): boolean {
  const utiles = lineas.map((l) => l.trim()).filter(Boolean);
  if (utiles.length === 0) return false;
  return utiles.every(
    (l) =>
      /^(cd |java |javac |[a-z][\w.-]*\s+-)/i.test(l) ||
      /^[a-z0-9_./\\-]{3,}$/i.test(l),
  );
}

/**
 * Extrae objetivo, bullets y párrafos del primer JavaDoc de un .java de teoría.
 * Ignora etiquetas @author / @see / @since. Sin HTML legacy.
 * Los bloques de terminal conservan saltos de línea.
 */
export function parseJavaDocTeoria(codigo: string): ExplicacionTeoria {
  const jd = codigo.match(/\/\*\*([\s\S]*?)\*\//);
  if (!jd?.[1]) return { ...VACIA };

  const lineas = jd[1]
    .split("\n")
    .map((line) => line.replace(/^\s*\*\s?/, ""))
    .filter((line) => !/^\s*@/.test(line));

  const textoPlano = lineas.join("\n");
  const objetivoMatch = textoPlano.match(
    /OBJETIVO:\s*([\s\S]*?)(?=\n\s*\n|\n\s*-\s|\n\s*CONTENIDO:|\n\s*SOLUCIÓN:|$)/i,
  );
  const objetivo = objetivoMatch ? stripInline(objetivoMatch[1]) : "";

  const bullets: string[] = [];
  const esBullet = new Array(lineas.length).fill(false);
  let bulletActual: string[] = [];

  const flushBullet = () => {
    if (bulletActual.length === 0) return;
    const t = stripInline(bulletActual.join(" "));
    if (t.length > 8) bullets.push(t);
    bulletActual = [];
  };

  for (let i = 0; i < lineas.length; i++) {
    const raw = lineas[i] ?? "";
    const trim = raw.trim();
    const m = trim.match(/^-\s+(.+)$/);
    if (m) {
      flushBullet();
      bulletActual = [m[1] ?? ""];
      esBullet[i] = true;
      continue;
    }
    if (
      bulletActual.length > 0 &&
      trim !== "" &&
      !/^OBJETIVO:/i.test(trim) &&
      !/^CONTENIDO:/i.test(trim) &&
      !/^SOLUCIÓN:/i.test(trim)
    ) {
      bulletActual.push(trim);
      esBullet[i] = true;
      continue;
    }
    flushBullet();
  }
  flushBullet();

  const restoLineas: string[] = [];
  let pasadoObjetivo = !objetivo;
  for (let i = 0; i < lineas.length; i++) {
    if (esBullet[i]) continue;
    const raw = lineas[i] ?? "";
    const trim = raw.trim();
    if (!pasadoObjetivo) {
      if (/^OBJETIVO:/i.test(trim)) {
        continue;
      }
      if (trim === "") {
        pasadoObjetivo = true;
      }
      continue;
    }
    restoLineas.push(raw.replace(/^\s*CONTENIDO:\s*/i, ""));
  }

  const parrafos: string[] = [];
  const seen = new Set<string>();
  for (const chunk of restoLineas.join("\n").split(/\n\s*\n/)) {
    const chunkLines = chunk.split("\n").map((l) => stripTags(l).trimEnd());
    const utiles = chunkLines.map((l) => l.trim()).filter(Boolean);
    if (utiles.length === 0) continue;

    const t = esBloqueComandos(utiles)
      ? utiles.join("\n")
      : stripInline(utiles.join(" "));

    if (t.length <= 20 && !t.includes("\n")) continue;
    if (/^OBJETIVO/i.test(t) || /^SOLUCIÓN/i.test(t)) continue;
    const key = t.slice(0, 80);
    if (seen.has(key)) continue;
    seen.add(key);
    parrafos.push(t);
  }

  return { objetivo, bullets, parrafos };
}
