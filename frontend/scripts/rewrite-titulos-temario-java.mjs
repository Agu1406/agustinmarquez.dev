/**
 * Reescribe solo H3.texto y ejercicio.titulo en temarios/java.ts
 * (humanización; no regenera párrafos ni código).
 *
 * Uso (desde frontend/): node scripts/rewrite-titulos-temario-java.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(
  __dirname,
  "../app/lib/teoria/temarios/java.ts",
);

const PARTICULAS = new Set([
  "y",
  "de",
  "del",
  "la",
  "el",
  "en",
  "a",
  "al",
  "un",
  "una",
  "o",
  "u",
]);

function humanizarCamel(trozo) {
  const palabras = trozo
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-z])(\d)/g, "$1 $2")
    .replace(/(\d)([A-Za-z])/g, "$1 $2")
    .split(/\s+/)
    .filter(Boolean);

  return palabras
    .map((palabra, indice) => {
      const baja = palabra.toLocaleLowerCase("es");
      if (indice > 0 && PARTICULAS.has(baja)) return baja;
      return baja.charAt(0).toLocaleUpperCase("es") + baja.slice(1);
    })
    .join(" ");
}

function tituloTemarioDesdeNombre(nombreOTexto) {
  const normalizado = nombreOTexto
    .replace(/\.java$/i, "")
    .replace(/_Pendiente$/i, "")
    .replace(/_SIN_RESOLVER$/i, "")
    .replace(/_Resuelto$/i, "")
    .replace(/_RESUELTO$/i, "")
    .trim();

  const conGuiones = normalizado.includes("_")
    ? normalizado
    : normalizado.replace(/^([UE]\d+)\s+/i, "$1_");

  const base = conGuiones;
  const match = base.match(/^([UE])(\d+)(?:_(.+))?$/i);
  if (!match) {
    return humanizarCamel(base.replace(/_/g, " ")) || base;
  }
  const letra = (match[1] ?? "U").toUpperCase();
  const digitos = match[2] ?? "0";
  const resto = match[3] ?? "";
  const codigo = `${letra}${digitos.padStart(2, "0")}`;
  if (!resto) return codigo;
  return `${codigo} ${humanizarCamel(resto)}`;
}

/** Detecta CamelCase o letra+dígito pegados (malo en headings). */
export function tituloTienePegados(titulo) {
  return /[a-z][A-Z]/.test(titulo) || /[a-z]\d/.test(titulo) || /\d[A-Za-z]/.test(titulo);
}

let src = fs.readFileSync(OUT, "utf8");
let h3 = 0;
let ej = 0;

src = src.replace(
  /(kind:\s*"h3",\s*texto:\s*)("(?:\\.|[^"\\])*")/g,
  (_, prefix, jsonStr) => {
    const old = JSON.parse(jsonStr);
    const next = tituloTemarioDesdeNombre(old);
    if (next !== old) h3 += 1;
    return `${prefix}${JSON.stringify(next)}`;
  },
);

src = src.replace(
  /(kind:\s*"ejercicio",\s*titulo:\s*)("(?:\\.|[^"\\])*")/g,
  (_, prefix, jsonStr) => {
    const old = JSON.parse(jsonStr);
    const next = tituloTemarioDesdeNombre(old);
    if (next !== old) ej += 1;
    return `${prefix}${JSON.stringify(next)}`;
  },
);

fs.writeFileSync(OUT, src, "utf8");
console.log(`Reescritos: ${h3} H3, ${ej} títulos de ejercicio → ${OUT}`);
