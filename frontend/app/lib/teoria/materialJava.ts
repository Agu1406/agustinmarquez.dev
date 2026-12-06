import fs from "node:fs";
import path from "node:path";
import {
  parseJavaDocTeoria,
  type ExplicacionTeoria,
} from "./parseJavaDocTeoria";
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
  /** Ruta relativa a `material/java/src`. */
  rel: string;
  codigo: string;
  /** Solo en teoría: prosa del JavaDoc encima del Monaco. */
  explicacion?: ExplicacionTeoria;
};

export type MaterialEjercicioPar = {
  id: string;
  /** «Ejercicio N: Título legible». */
  titulo: string;
  /** OBJETIVO del JavaDoc del pendiente. */
  objetivo: string;
  pendiente: MaterialArchivo;
  resuelto?: MaterialArchivo;
};

export type MaterialPractica = {
  id: string;
  titulo: string;
  pendiente?: MaterialArchivo;
  resuelto?: MaterialArchivo;
  /** PDF aún no; UI muestra aviso. */
  enunciadoPdf: false;
};

export type MaterialPaquete = {
  temaSlug: string;
  carpeta: string;
  teoria: MaterialArchivo[];
  ejercicios: MaterialEjercicioPar[];
  practicas: MaterialPractica[];
};

/** Slug web → carpeta bajo `ev1/ut1_fundamentosjava` (piloto UT1). */
export const MATERIAL_UT1_POR_SLUG: Record<
  string,
  { carpeta: string }
> = {
  "entorno-jvm-jdk": { carpeta: "u01entornojvmjdk" },
  "tipos-variables-conversion": { carpeta: "u02tiposvariablesconversion" },
  comentarios: { carpeta: "u03comentariosestilo" },
};

function javaSrcRoot(): string {
  const candidatos = [
    path.join(process.cwd(), "material", "java", "src"),
    path.join(process.cwd(), "..", "material", "java", "src"),
  ];
  for (const candidato of candidatos) {
    if (fs.existsSync(candidato)) return candidato;
  }
  return candidatos[1]!;
}

function ut1Root(): string {
  return path.join(javaSrcRoot(), "ev1", "ut1_fundamentosjava");
}

function leerArchivo(abs: string, srcRoot: string): MaterialArchivo | null {
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return null;
  if (!abs.endsWith(".java")) return null;
  const codigo = fs.readFileSync(abs, "utf8");
  const rel = path.relative(srcRoot, abs).split(path.sep).join("/");
  return { nombre: path.basename(abs), rel, codigo };
}

function listarJava(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".java"))
    .sort((a, b) => a.localeCompare(b, "es"));
}

function esPendienteNombre(nombre: string): boolean {
  return /_Pendiente\.java$|_SIN_RESOLVER\.java$/i.test(nombre);
}

function esResueltoNombre(nombre: string): boolean {
  return /_Resuelto\.java$|_RESUELTO\.java$/i.test(nombre);
}

function baseEjercicio(nombre: string): string {
  return nombre
    .replace(/_Pendiente\.java$/i, "")
    .replace(/_SIN_RESOLVER\.java$/i, "")
    .replace(/_Resuelto\.java$/i, "")
    .replace(/_RESUELTO\.java$/i, "");
}

function cargarTeoria(
  subtemaDir: string,
  srcRoot: string,
): MaterialArchivo[] {
  const teoriaDir = path.join(subtemaDir, "teoria");
  const salida: MaterialArchivo[] = [];
  for (const nombre of listarJava(teoriaDir)) {
    const archivo = leerArchivo(path.join(teoriaDir, nombre), srcRoot);
    if (!archivo) continue;
    salida.push({
      ...archivo,
      explicacion: parseJavaDocTeoria(archivo.codigo),
    });
  }
  return salida;
}

function cargarEjercicios(
  subtemaDir: string,
  srcRoot: string,
): MaterialEjercicioPar[] {
  const ejerciciosDir = path.join(subtemaDir, "ejercicios");
  const pendientesDir = path.join(ejerciciosDir, "pendientes");
  const resueltosDir = path.join(ejerciciosDir, "resueltos");

  const pendientesFlat = fs.existsSync(pendientesDir)
    ? listarJava(pendientesDir).map((n) => path.join(pendientesDir, n))
    : listarJava(ejerciciosDir)
        .filter(esPendienteNombre)
        .map((n) => path.join(ejerciciosDir, n));

  const resueltosFlat = fs.existsSync(resueltosDir)
    ? listarJava(resueltosDir).map((n) => path.join(resueltosDir, n))
    : listarJava(ejerciciosDir)
        .filter(esResueltoNombre)
        .map((n) => path.join(ejerciciosDir, n));

  const resueltoPorBase = new Map<string, string>();
  for (const abs of resueltosFlat) {
    resueltoPorBase.set(baseEjercicio(path.basename(abs)), abs);
  }

  const pares: MaterialEjercicioPar[] = [];
  for (const absPend of pendientesFlat) {
    const nombre = path.basename(absPend);
    const pendiente = leerArchivo(absPend, srcRoot);
    if (!pendiente) continue;
    const base = baseEjercicio(nombre);
    const absRes = resueltoPorBase.get(base);
    const resuelto = absRes ? leerArchivo(absRes, srcRoot) : undefined;
    const explicacion = parseJavaDocTeoria(pendiente.codigo);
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

function cargarPracticas(
  subtemaDir: string,
  srcRoot: string,
): MaterialPractica[] {
  const practicasDir = path.join(subtemaDir, "practicas");
  if (!fs.existsSync(practicasDir)) return [];

  const out: MaterialPractica[] = [];
  const entradas = fs.readdirSync(practicasDir, { withFileTypes: true });

  for (const ent of entradas) {
    if (ent.isDirectory()) {
      const proyectoDir = path.join(practicasDir, ent.name);
      const javaFiles = listarJava(proyectoDir);
      const pendienteNombre = javaFiles.find(esPendienteNombre);
      const resueltoNombre = javaFiles.find(esResueltoNombre);
      const pendiente = pendienteNombre
        ? leerArchivo(path.join(proyectoDir, pendienteNombre), srcRoot)
        : undefined;
      const resuelto = resueltoNombre
        ? leerArchivo(path.join(proyectoDir, resueltoNombre), srcRoot)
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
      const pendiente = leerArchivo(path.join(practicasDir, ent.name), srcRoot);
      if (!pendiente) continue;
      const base = baseEjercicio(ent.name);
      const resueltoNombre = listarJava(practicasDir).find(
        (n) => esResueltoNombre(n) && baseEjercicio(n) === base,
      );
      const resuelto = resueltoNombre
        ? leerArchivo(path.join(practicasDir, resueltoNombre), srcRoot)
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

export function getMaterialPaquete(
  temaSlug: string,
): MaterialPaquete | null {
  const meta = MATERIAL_UT1_POR_SLUG[temaSlug];
  if (!meta) return null;

  const srcRoot = javaSrcRoot();
  const subtemaDir = path.join(ut1Root(), meta.carpeta);
  if (!fs.existsSync(subtemaDir)) return null;

  return {
    temaSlug,
    carpeta: meta.carpeta,
    teoria: cargarTeoria(subtemaDir, srcRoot),
    ejercicios: cargarEjercicios(subtemaDir, srcRoot),
    practicas: cargarPracticas(subtemaDir, srcRoot),
  };
}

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

/** Solo ejercicios/prácticas pendientes (sin teoría). */
export function listarPendientesDescarga(
  paquete: MaterialPaquete,
): MaterialArchivo[] {
  const out: MaterialArchivo[] = [];
  for (const ej of paquete.ejercicios) {
    out.push(ej.pendiente);
  }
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

/** Fuentes bajo practicas/ (pendiente y/o resuelto de cada práctica). */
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

export function contarPacks(paquete: MaterialPaquete): Record<
  MaterialPackId,
  number
> {
  return {
    teoria: paquete.teoria.length,
    pendientes: listarPendientesDescarga(paquete).length,
    resueltos: listarResueltosDescarga(paquete).length,
    practicas: listarPracticasDescarga(paquete).length,
  };
}

export function parsePacksQuery(
  raw: string | null,
): MaterialPackId[] {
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
    else if (pack === "pendientes") out.push(...listarPendientesDescarga(paquete));
    else if (pack === "resueltos") out.push(...listarResueltosDescarga(paquete));
    else if (pack === "practicas") out.push(...listarPracticasDescarga(paquete));
  }
  return dedupePorRel(out);
}

export function tieneMaterialUt1(temaSlug: string): boolean {
  return temaSlug in MATERIAL_UT1_POR_SLUG;
}
