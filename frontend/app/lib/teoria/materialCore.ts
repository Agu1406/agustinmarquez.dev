import fs from "node:fs";
import path from "node:path";
import { parseAulaHeader, type ExplicacionTeoria } from "./parseAulaHeader";
import {
  partesNombreMaterial,
  tituloEjercicioLegible,
} from "./titulosMaterial";

export type { ExplicacionTeoria };
export {
  etiquetaTeoriaLegible,
  partesNombreMaterial,
  tituloEjercicioLegible,
} from "./titulosMaterial";

export type MaterialArchivo = {
  nombre: string;
  /** Ruta relativa a `material/<lang>/src`. */
  rel: string;
  codigo: string;
  explicacion?: ExplicacionTeoria;
};

export type MaterialEjercicioPar = {
  id: string;
  titulo: string;
  objetivo: string;
  pendiente: MaterialArchivo;
  resuelto?: MaterialArchivo;
};

export type MaterialPractica = {
  id: string;
  titulo: string;
  pendiente?: MaterialArchivo;
  resuelto?: MaterialArchivo;
  enunciadoPdf: false;
};

export type MaterialPaquete = {
  temaSlug: string;
  carpeta: string;
  teoria: MaterialArchivo[];
  ejercicios: MaterialEjercicioPar[];
  practicas: MaterialPractica[];
};

export type MaterialPackId =
  | "teoria"
  | "pendientes"
  | "resueltos"
  | "practicas";

export const MATERIAL_PACK_IDS: readonly MaterialPackId[] = [
  "teoria",
  "pendientes",
  "resueltos",
  "practicas",
] as const;

export type MaterialLangConfig = {
  lang: "java" | "cpp" | "python";
  /** Extensiones de código de aula (con punto). */
  extensiones: readonly string[];
  /** Slug web → una o varias carpetas relativas a src. */
  porSlug: Record<string, { rels: readonly string[] }>;
};

function srcRoot(lang: string): string {
  const candidatos = [
    path.join(process.cwd(), "material", lang, "src"),
    path.join(process.cwd(), "..", "material", lang, "src"),
  ];
  for (const candidato of candidatos) {
    if (fs.existsSync(candidato)) return candidato;
  }
  return candidatos[1]!;
}

function tieneExt(nombre: string, extensiones: readonly string[]): boolean {
  const lower = nombre.toLowerCase();
  return extensiones.some((ext) => lower.endsWith(ext.toLowerCase()));
}

function listarCodigo(
  dir: string,
  extensiones: readonly string[],
): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => tieneExt(f, extensiones))
    .sort((a, b) => a.localeCompare(b, "es"));
}

function esPendienteNombre(nombre: string): boolean {
  return /_Pendiente\.[^.]+$|_SIN_RESOLVER\.[^.]+$/i.test(nombre);
}

function esResueltoNombre(nombre: string): boolean {
  return /_Resuelto\.[^.]+$|_RESUELTO\.[^.]+$/i.test(nombre);
}

function baseEjercicio(nombre: string): string {
  return nombre
    .replace(/_Pendiente\.[^.]+$/i, "")
    .replace(/_SIN_RESOLVER\.[^.]+$/i, "")
    .replace(/_Resuelto\.[^.]+$/i, "")
    .replace(/_RESUELTO\.[^.]+$/i, "");
}

function leerArchivo(
  abs: string,
  root: string,
  extensiones: readonly string[],
): MaterialArchivo | null {
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return null;
  if (!tieneExt(path.basename(abs), extensiones)) return null;
  const codigo = fs.readFileSync(abs, "utf8");
  const rel = path.relative(root, abs).split(path.sep).join("/");
  return { nombre: path.basename(abs), rel, codigo };
}

function listarTeoriaAbs(
  teoriaDir: string,
  extensiones: readonly string[],
): string[] {
  if (!fs.existsSync(teoriaDir)) return [];
  const out: string[] = [];
  for (const nombre of listarCodigo(teoriaDir, extensiones)) {
    out.push(path.join(teoriaDir, nombre));
  }
  let entradas;
  try {
    entradas = fs.readdirSync(teoriaDir, { withFileTypes: true });
  } catch {
    return out;
  }
  const subdirs = entradas
    .filter((e) => e.isDirectory() && /^U\d+_/i.test(e.name))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, "es"));
  for (const sub of subdirs) {
    const dir = path.join(teoriaDir, sub);
    for (const nombre of listarCodigo(dir, extensiones)) {
      out.push(path.join(dir, nombre));
    }
  }
  return out;
}

function cargarTeoria(
  subtemaDir: string,
  root: string,
  extensiones: readonly string[],
): MaterialArchivo[] {
  const teoriaDir = path.join(subtemaDir, "teoria");
  const salida: MaterialArchivo[] = [];
  for (const abs of listarTeoriaAbs(teoriaDir, extensiones)) {
    const archivo = leerArchivo(abs, root, extensiones);
    if (!archivo) continue;
    salida.push({
      ...archivo,
      explicacion: parseAulaHeader(archivo.codigo, archivo.nombre),
    });
  }
  return salida;
}

function cargarEjercicios(
  subtemaDir: string,
  root: string,
  extensiones: readonly string[],
): MaterialEjercicioPar[] {
  const ejerciciosDir = path.join(subtemaDir, "ejercicios");
  const pendientesDir = path.join(ejerciciosDir, "pendientes");
  const resueltosDir = path.join(ejerciciosDir, "resueltos");

  const pendientesFlat = fs.existsSync(pendientesDir)
    ? listarCodigo(pendientesDir, extensiones).map((n) =>
        path.join(pendientesDir, n),
      )
    : listarCodigo(ejerciciosDir, extensiones)
        .filter(esPendienteNombre)
        .map((n) => path.join(ejerciciosDir, n));

  const resueltosFlat = fs.existsSync(resueltosDir)
    ? listarCodigo(resueltosDir, extensiones).map((n) =>
        path.join(resueltosDir, n),
      )
    : listarCodigo(ejerciciosDir, extensiones)
        .filter(esResueltoNombre)
        .map((n) => path.join(ejerciciosDir, n));

  const resueltoPorBase = new Map<string, string>();
  for (const abs of resueltosFlat) {
    resueltoPorBase.set(baseEjercicio(path.basename(abs)), abs);
  }

  const pares: MaterialEjercicioPar[] = [];
  for (const absPend of pendientesFlat) {
    const nombre = path.basename(absPend);
    const pendiente = leerArchivo(absPend, root, extensiones);
    if (!pendiente) continue;
    const base = baseEjercicio(nombre);
    const absRes = resueltoPorBase.get(base);
    const resuelto = absRes
      ? leerArchivo(absRes, root, extensiones)
      : undefined;
    const explicacion = parseAulaHeader(pendiente.codigo, pendiente.nombre);
    pares.push({
      id: base,
      titulo: tituloEjercicioLegible(base),
      objetivo: explicacion.objetivo,
      pendiente,
      resuelto: resuelto ?? undefined,
    });
  }
  return pares;
}

function esMadridPractica(nombre: string): boolean {
  return /madrid/i.test(nombre);
}

function cargarPracticas(
  subtemaDir: string,
  root: string,
  extensiones: readonly string[],
): MaterialPractica[] {
  const practicasDir = path.join(subtemaDir, "practicas");
  if (!fs.existsSync(practicasDir)) return [];

  const out: MaterialPractica[] = [];
  const entradas = fs.readdirSync(practicasDir, { withFileTypes: true });

  for (const ent of entradas) {
    if (esMadridPractica(ent.name)) continue;
    if (ent.isDirectory()) {
      const proyectoDir = path.join(practicasDir, ent.name);
      const files = listarCodigo(proyectoDir, extensiones);
      const pendienteNombre = files.find(esPendienteNombre);
      const resueltoNombre = files.find(esResueltoNombre);
      const pendiente = pendienteNombre
        ? leerArchivo(path.join(proyectoDir, pendienteNombre), root, extensiones)
        : undefined;
      const resuelto = resueltoNombre
        ? leerArchivo(path.join(proyectoDir, resueltoNombre), root, extensiones)
        : undefined;
      out.push({
        id: ent.name,
        titulo: partesNombreMaterial(ent.name).titulo || ent.name,
        pendiente: pendiente ?? undefined,
        resuelto: resuelto ?? undefined,
        enunciadoPdf: false,
      });
      continue;
    }
    if (ent.isFile() && esPendienteNombre(ent.name)) {
      const pendiente = leerArchivo(
        path.join(practicasDir, ent.name),
        root,
        extensiones,
      );
      if (!pendiente) continue;
      const base = baseEjercicio(ent.name);
      const resueltoNombre = listarCodigo(practicasDir, extensiones).find(
        (n) => esResueltoNombre(n) && baseEjercicio(n) === base,
      );
      const resuelto = resueltoNombre
        ? leerArchivo(
            path.join(practicasDir, resueltoNombre),
            root,
            extensiones,
          )
        : undefined;
      out.push({
        id: base,
        titulo: tituloEjercicioLegible(base),
        pendiente,
        resuelto: resuelto ?? undefined,
        enunciadoPdf: false,
      });
    }
  }

  return out.sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));
}

function dedupePorRel(archivos: MaterialArchivo[]): MaterialArchivo[] {
  const seen = new Set<string>();
  const out: MaterialArchivo[] = [];
  for (const a of archivos) {
    if (seen.has(a.rel)) continue;
    seen.add(a.rel);
    out.push(a);
  }
  return out;
}

function dedupeEjercicios(
  pares: MaterialEjercicioPar[],
): MaterialEjercicioPar[] {
  const seen = new Set<string>();
  const out: MaterialEjercicioPar[] = [];
  for (const p of pares) {
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    out.push(p);
  }
  return out;
}

export function createMaterialApi(config: MaterialLangConfig) {
  const { lang, extensiones, porSlug } = config;

  function getMaterialPaquete(temaSlug: string): MaterialPaquete | null {
    const meta = porSlug[temaSlug];
    if (!meta || meta.rels.length === 0) return null;

    const root = srcRoot(lang);
    const teoria: MaterialArchivo[] = [];
    const ejercicios: MaterialEjercicioPar[] = [];
    const practicas: MaterialPractica[] = [];
    const carpetasOk: string[] = [];

    for (const rel of meta.rels) {
      const subtemaDir = path.join(root, ...rel.split("/"));
      if (!fs.existsSync(subtemaDir)) continue;
      carpetasOk.push(rel);
      teoria.push(...cargarTeoria(subtemaDir, root, extensiones));
      ejercicios.push(...cargarEjercicios(subtemaDir, root, extensiones));
      practicas.push(...cargarPracticas(subtemaDir, root, extensiones));
    }

    if (carpetasOk.length === 0) return null;

    return {
      temaSlug,
      carpeta: carpetasOk.join("+"),
      teoria: dedupePorRel(teoria),
      ejercicios: dedupeEjercicios(ejercicios),
      practicas,
    };
  }

  function tieneMaterial(temaSlug: string): boolean {
    return temaSlug in porSlug;
  }

  return { getMaterialPaquete, tieneMaterial };
}

export function listarPendientesDescarga(
  paquete: MaterialPaquete,
): MaterialArchivo[] {
  const out: MaterialArchivo[] = [];
  for (const ej of paquete.ejercicios) out.push(ej.pendiente);
  for (const pr of paquete.practicas) {
    if (pr.pendiente) out.push(pr.pendiente);
  }
  return dedupePorRel(out);
}

export function listarResueltosDescarga(
  paquete: MaterialPaquete,
): MaterialArchivo[] {
  const out: MaterialArchivo[] = [];
  for (const ej of paquete.ejercicios) {
    if (ej.resuelto) out.push(ej.resuelto);
  }
  for (const pr of paquete.practicas) {
    if (pr.resuelto) out.push(pr.resuelto);
  }
  return dedupePorRel(out);
}

export function listarPracticasDescarga(
  paquete: MaterialPaquete,
): MaterialArchivo[] {
  const out: MaterialArchivo[] = [];
  for (const pr of paquete.practicas) {
    if (pr.pendiente) out.push(pr.pendiente);
    if (pr.resuelto) out.push(pr.resuelto);
  }
  return dedupePorRel(out);
}

export function contarPacks(
  paquete: MaterialPaquete,
): Record<MaterialPackId, number> {
  return {
    teoria: paquete.teoria.length,
    pendientes: listarPendientesDescarga(paquete).length,
    resueltos: listarResueltosDescarga(paquete).length,
    practicas: listarPracticasDescarga(paquete).length,
  };
}

export function parsePacksQuery(raw: string | null): MaterialPackId[] {
  if (!raw) return [];
  const valid = new Set<string>(MATERIAL_PACK_IDS);
  const out: MaterialPackId[] = [];
  const seen = new Set<MaterialPackId>();
  for (const part of raw.split(",")) {
    const id = part.trim().toLowerCase() as MaterialPackId;
    if (!valid.has(id) || seen.has(id)) continue;
    seen.add(id);
    out.push(id);
  }
  return out;
}

export function listarArchivosPorPacks(
  paquete: MaterialPaquete,
  packs: readonly MaterialPackId[],
): MaterialArchivo[] {
  const out: MaterialArchivo[] = [];
  for (const pack of packs) {
    if (pack === "teoria") out.push(...paquete.teoria);
    else if (pack === "pendientes")
      out.push(...listarPendientesDescarga(paquete));
    else if (pack === "resueltos") out.push(...listarResueltosDescarga(paquete));
    else if (pack === "practicas")
      out.push(...listarPracticasDescarga(paquete));
  }
  return dedupePorRel(out);
}
