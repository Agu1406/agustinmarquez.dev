import {
  getMaterialPaquete as getMaterialPaqueteJava,
  tieneMaterialJava,
  type MaterialPaquete,
} from "./materialJava";

export type { MaterialPaquete };

/**
 * Material de aula por asignatura. Hoy solo Java; otros slugs → null.
 */
export function getMaterialPaquete(
  asignaturaSlug: string,
  temaSlug: string,
): MaterialPaquete | null {
  if (asignaturaSlug === "java") {
    return getMaterialPaqueteJava(temaSlug);
  }
  return null;
}

export function tieneMaterial(
  asignaturaSlug: string,
  temaSlug: string,
): boolean {
  if (asignaturaSlug === "java") {
    return tieneMaterialJava(temaSlug);
  }
  return false;
}
