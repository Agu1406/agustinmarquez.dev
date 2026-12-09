import {
  getMaterialPaquete as getMaterialPaqueteJava,
  tieneMaterialJava,
} from "./materialJava";
import {
  getMaterialPaqueteCpp,
  tieneMaterialCpp,
} from "./materialCpp";
import {
  getMaterialPaquetePython,
  tieneMaterialPython,
} from "./materialPython";
import type { MaterialPaquete } from "./materialCore";

export type {
  MaterialArchivo,
  MaterialEjercicioPar,
  MaterialPaquete,
  MaterialPackId,
  MaterialPractica,
} from "./materialCore";
export {
  contarPacks,
  listarArchivosPorPacks,
  listarPendientesDescarga,
  listarPracticasDescarga,
  listarResueltosDescarga,
  MATERIAL_PACK_IDS,
  parsePacksQuery,
} from "./materialCore";

/**
 * Material de aula por asignatura (java / cpp / python).
 */
export function getMaterialPaquete(
  asignaturaSlug: string,
  temaSlug: string,
): MaterialPaquete | null {
  if (asignaturaSlug === "java") return getMaterialPaqueteJava(temaSlug);
  if (asignaturaSlug === "cpp") return getMaterialPaqueteCpp(temaSlug);
  if (asignaturaSlug === "python") return getMaterialPaquetePython(temaSlug);
  return null;
}

export function tieneMaterial(
  asignaturaSlug: string,
  temaSlug: string,
): boolean {
  if (asignaturaSlug === "java") return tieneMaterialJava(temaSlug);
  if (asignaturaSlug === "cpp") return tieneMaterialCpp(temaSlug);
  if (asignaturaSlug === "python") return tieneMaterialPython(temaSlug);
  return false;
}
