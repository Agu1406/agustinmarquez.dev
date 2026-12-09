import {
  createMaterialApi,
  type MaterialLangConfig,
  type MaterialPaquete,
} from "./materialCore";

/** Slug web (temarios/python.ts) → carpetas bajo material/python/src. */
export const MATERIAL_PYTHON_POR_SLUG: Record<
  string,
  { rels: readonly string[] }
> = {
  "fundamentos-python": {
    rels: [
      "ev1/ut1_fundamentospython/u01entornopython",
      "ev1/ut1_fundamentospython/u02tiposvariables",
      "ev1/ut1_fundamentospython/u03inputcomentarios",
    ],
  },
  "control-flujo-python": {
    rels: [
      "ev1/ut2_controlflujometodos/u01condicionales",
      "ev1/ut2_controlflujometodos/u02bucles",
      "ev1/ut2_controlflujometodos/u03funciones",
      "ev1/ut2_controlflujometodos/u04validacionentrada",
      "ev1/ut2_controlflujometodos/u05repaso",
    ],
  },
  "strings-python": { rels: ["ev1/ut3_strings"] },
  "colecciones-python": {
    rels: [
      "ev2/ut4_colecciones/u01listas",
      "ev2/ut4_colecciones/u02tuplas",
      "ev2/ut4_colecciones/u03diccionarios",
      "ev2/ut4_colecciones/u04numpy",
      "ev2/ut4_colecciones/u05pandas",
      "ev2/ut4_colecciones/u06repaso",
    ],
  },
  "poo-io-python": {
    rels: [
      "ev2/ut5_pooexcepcionesio/u01poobasica",
      "ev2/ut5_pooexcepcionesio/u02excepciones",
      "ev2/ut5_pooexcepcionesio/u03ficherosio",
    ],
  },
  "poo-avanzada-python": {
    rels: [
      "ev3/ut6_pooavanzadaestructuras/u01herenciapolimorfismo",
      "ev3/ut6_pooavanzadaestructuras/u02coleccionesestructuras",
      "ev3/ut6_pooavanzadaestructuras/u03concurrenciamultihilo",
      "ev3/ut6_pooavanzadaestructuras/u04repaso",
    ],
  },
  "persistencia-python": {
    rels: [
      "ev3/ut7_persistenciaapi/u01sqlite",
      "ev3/ut7_persistenciaapi/u02basesdatos",
      "ev3/ut7_persistenciaapi/u03pooavanzado",
      "ev3/ut7_persistenciaapi/u04orm",
      "ev3/ut7_persistenciaapi/u05repaso",
    ],
  },
  "flask-python": {
    rels: [
      "ev3/ut8_frameworksweb/u01flask",
      "ev3/ut8_frameworksweb/u02repaso",
    ],
  },
  "funcional-python": {
    rels: [
      "ev3/ut9_programacionfuncional/pf/u01lambda",
      "ev3/ut9_programacionfuncional/pf/u02streams",
      "ev3/ut9_programacionfuncional/pf/u03optional",
      "ev3/ut9_programacionfuncional/pf/u04principios",
      "ev3/ut9_programacionfuncional/pf/u05repaso",
    ],
  },
};

const PYTHON_CONFIG: MaterialLangConfig = {
  lang: "python",
  extensiones: [".py"],
  porSlug: MATERIAL_PYTHON_POR_SLUG,
};

const api = createMaterialApi(PYTHON_CONFIG);

export function getMaterialPaquetePython(
  temaSlug: string,
): MaterialPaquete | null {
  return api.getMaterialPaquete(temaSlug);
}

export function tieneMaterialPython(temaSlug: string): boolean {
  return api.tieneMaterial(temaSlug);
}
