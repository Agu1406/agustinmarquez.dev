/**
 * Títulos legibles a partir de nombres de fichero Java (U0N_… / E0N_…).
 */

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

export type PartesNombreMaterial = {
  /** Prefijo tipo U04 / E09; null si no aplica. */
  codigo: string | null;
  /** Número de ejercicio (E09 → 9); null si no es E{NN}. */
  numero: number | null;
  /** Título humanizado (SEO / UI). */
  titulo: string;
};

function humanizarCamel(trozo: string): string {
  const palabras = trozo
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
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

/**
 * `U04_CompilarYEjecutarTerminal.java` → codigo U04, título «Compilar y ejecutar terminal».
 * `E09_ObjetivosDeHoy` → codigo E09, numero 9, título «Objetivos de hoy».
 */
export function partesNombreMaterial(nombreOBase: string): PartesNombreMaterial {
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

/**
 * Etiqueta de ancla / listado para demos de teoría.
 * Acepta nombre (`U01_If.java`) o ruta relativa (`…/U01_Clases/Main.java`).
 */
export function etiquetaTeoriaLegible(nombreORel: string): string {
  const partesRuta = nombreORel.replace(/\\/g, "/").split("/");
  const nombre = partesRuta[partesRuta.length - 1] ?? nombreORel;
  const padre =
    partesRuta.length >= 2 ? partesRuta[partesRuta.length - 2]! : null;
  if (padre && /^U\d+_/i.test(padre)) {
    const carpeta = partesNombreMaterial(padre).titulo;
    if (/^Main\.java$/i.test(nombre)) return carpeta;
    return `${carpeta} · ${partesNombreMaterial(nombre).titulo}`;
  }
  return partesNombreMaterial(nombre).titulo;
}

/** «Ejercicio 9: Objetivos de hoy». */
export function tituloEjercicioLegible(idOBase: string): string {
  const partes = partesNombreMaterial(idOBase);
  if (partes.numero !== null) {
    return `Ejercicio ${partes.numero}: ${partes.titulo}`;
  }
  return partes.titulo;
}
