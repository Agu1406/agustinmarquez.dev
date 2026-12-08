/**
 * Fallar en voz alta si títulos legibles tienen CamelCase o letra+dígito pegados.
 * Uso (desde frontend/): node scripts/check-titulos-material.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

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

function partesNombreMaterial(nombreOBase) {
  const base = nombreOBase
    .replace(/\.java$/i, "")
    .replace(/_Pendiente$/i, "")
    .replace(/_SIN_RESOLVER$/i, "")
    .replace(/_Resuelto$/i, "")
    .replace(/_RESUELTO$/i, "");

  const match = base.match(/^([UE])(\d+)(?:_(.+))?$/i);
  if (!match) {
    return {
      codigo: null,
      numero: null,
      titulo: humanizarCamel(base.replace(/_/g, " ")) || base,
    };
  }

  const letra = (match[1] ?? "U").toUpperCase();
  const digitos = match[2] ?? "0";
  const resto = match[3] ?? "";
  const codigo = `${letra}${digitos.padStart(2, "0")}`;
  const numero = letra === "E" ? Number.parseInt(digitos, 10) : null;
  const titulo = resto
    ? humanizarCamel(resto)
    : humanizarCamel(base.replace(/_/g, " "));

  return { codigo, numero, titulo };
}

function etiquetaTeoriaLegible(nombreORel) {
  const partesRuta = nombreORel.replace(/\\/g, "/").split("/");
  const nombre = partesRuta[partesRuta.length - 1] ?? nombreORel;
  const padre =
    partesRuta.length >= 2 ? partesRuta[partesRuta.length - 2] : null;
  if (padre && /^U\d+_/i.test(padre)) {
    const carpeta = partesNombreMaterial(padre).titulo;
    if (/^Main\.java$/i.test(nombre)) return carpeta;
    return `${carpeta} · ${partesNombreMaterial(nombre).titulo}`;
  }
  return partesNombreMaterial(nombre).titulo;
}

function tituloTienePegados(titulo) {
  // U01 / E09 al inicio no cuentan como pegado letra+dígito de palabra.
  const sinCodigo = titulo.replace(/^[UE]\d+\s+/i, "");
  return (
    /[a-z][A-Z]/.test(sinCodigo) ||
    /[a-z]\d/.test(sinCodigo) ||
    /\d[A-Za-z]/.test(sinCodigo)
  );
}

// --- Unit checks ---
assert.equal(humanizarCamel("Programa1"), "Programa 1");
assert.equal(
  humanizarCamel("CompilarYEjecutarTerminal"),
  "Compilar y Ejecutar Terminal",
);
assert.equal(humanizarCamel("MiPrimerPrograma"), "Mi Primer Programa");
assert.equal(partesNombreMaterial("U01_Programa1.java").titulo, "Programa 1");
assert.equal(etiquetaTeoriaLegible("U01_Programa1.java"), "Programa 1");
assert.equal(
  etiquetaTeoriaLegible("ev1/ut1/teoria/U01_Programa1.java"),
  "Programa 1",
);
assert.equal(
  partesNombreMaterial("E09_ObjetivosDeHoy_Pendiente.java").titulo,
  "Objetivos de Hoy",
);

// --- Temario java.ts headings ---
const javaTs = fs.readFileSync(
  path.join(__dirname, "../app/lib/teoria/temarios/java.ts"),
  "utf8",
);

const malos = [];
for (const m of javaTs.matchAll(
  /kind:\s*"h3",\s*texto:\s*("(?:\\.|[^"\\])*")/g,
)) {
  const t = JSON.parse(m[1]);
  if (tituloTienePegados(t)) malos.push(`h3: ${t}`);
}
for (const m of javaTs.matchAll(
  /kind:\s*"ejercicio",\s*titulo:\s*("(?:\\.|[^"\\])*")/g,
)) {
  const t = JSON.parse(m[1]);
  if (tituloTienePegados(t)) malos.push(`ejercicio: ${t}`);
}

assert.equal(
  malos.length,
  0,
  `Títulos de heading con palabras pegadas:\n${malos.slice(0, 20).join("\n")}`,
);

console.log("check-titulos-material: ok");
