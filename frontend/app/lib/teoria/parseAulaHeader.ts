import {
  parseJavaDocTeoria,
  type ExplicacionTeoria,
} from "./parseJavaDocTeoria";

export type { ExplicacionTeoria };

const VACIA: ExplicacionTeoria = {
  objetivo: "",
  bullets: [],
  parrafos: [],
};

function stripInline(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

/**
 * Cabecera de aula C++ (comentario de bloque) o Python (docstring).
 * Misma forma que JavaDoc: OBJETIVO + bullets `-`.
 */
function parseBloqueTexto(bloque: string): ExplicacionTeoria {
  const lineas = bloque
    .split("\n")
    .map((line) => line.replace(/^\s*\*\s?/, "").replace(/^\s*\/\*\s?/, ""))
    .map((line) => line.replace(/\s*\*\/\s*$/, ""));

  const textoPlano = lineas.join("\n");
  const objetivoMatch = textoPlano.match(
    /OBJETIVO:\s*([\s\S]*?)(?=\n\s*\n|\n\s*-\s|\n\s*TEORIA|\n\s*Autor:|$)/i,
  );
  const objetivo = objetivoMatch ? stripInline(objetivoMatch[1] ?? "") : "";

  const bullets: string[] = [];
  for (const line of lineas) {
    const m = line.trim().match(/^-\s+(.+)$/);
    if (m?.[1] && m[1].trim().length > 8) {
      bullets.push(stripInline(m[1]));
    }
  }

  const parrafos: string[] = [];
  let pasadoObjetivo = !objetivo;
  const resto: string[] = [];
  for (const line of lineas) {
    const trim = line.trim();
    if (!pasadoObjetivo) {
      if (/^OBJETIVO:/i.test(trim)) continue;
      if (trim === "") pasadoObjetivo = true;
      continue;
    }
    if (/^Autor:/i.test(trim) || /^Contacto:/i.test(trim)) break;
    if (/^-\s+/.test(trim)) continue;
    resto.push(line);
  }
  for (const chunk of resto.join("\n").split(/\n\s*\n/)) {
    const t = stripInline(chunk);
    if (t.length > 20 && !/^OBJETIVO/i.test(t)) parrafos.push(t);
  }

  return { objetivo, bullets, parrafos };
}

/** Extrae prosa de cabecera según extensión / estilo del fichero. */
export function parseAulaHeader(codigo: string, nombre: string): ExplicacionTeoria {
  const lower = nombre.toLowerCase();
  if (lower.endsWith(".java")) {
    return parseJavaDocTeoria(codigo);
  }

  if (lower.endsWith(".py")) {
    const doc = codigo.match(/^[\s\S]*?("""|''')([\s\S]*?)\1/);
    if (doc?.[2]) return parseBloqueTexto(doc[2]);
    const block = codigo.match(/\/\*([\s\S]*?)\*\//);
    if (block?.[1]) return parseBloqueTexto(block[1]);
    return { ...VACIA };
  }

  // C++ / cabeceras
  const block = codigo.match(/\/\*([\s\S]*?)\*\//);
  if (block?.[1]) return parseBloqueTexto(block[1]);
  return { ...VACIA };
}
