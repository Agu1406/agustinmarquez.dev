import {
  createMaterialApi,
  type MaterialLangConfig,
  type MaterialPaquete,
} from "./materialCore";

/** Slug web (temarios/cpp.ts) → carpetas bajo material/cpp/src. */
export const MATERIAL_CPP_POR_SLUG: Record<string, { rels: readonly string[] }> =
  {
    "fundamentos-cpp": {
      rels: [
        "ev1/ut1_fundamentoscpp/u01entornocompilador",
        "ev1/ut1_fundamentoscpp/u02tiposvariables",
        "ev1/ut1_fundamentoscpp/u03comentariosentrada",
      ],
    },
    "control-flujo-cpp": {
      rels: [
        "ev1/ut2_controlflujometodos/u01operadoresybasicos",
        "ev1/ut2_controlflujometodos/u02condicionales",
        "ev1/ut2_controlflujometodos/u03bucles",
        "ev1/ut2_controlflujometodos/u04metodos",
        "ev1/ut2_controlflujometodos/u05repaso",
      ],
    },
    "strings-cpp": { rels: ["ev1/ut3_strings"] },
    "tipos-compuestos-cpp": {
      rels: ["ev1/ut4_tiposcompuestos/u01enumstructsrefs"],
    },
    "punteros-memoria-cpp": {
      rels: ["ev2/ut3_punterosmemoria/u01punteros"],
    },
    "colecciones-cpp": {
      rels: [
        "ev2/ut4_colecciones/u01arrays",
        "ev2/ut4_colecciones/u02listasydiccionarios",
        "ev2/ut4_colecciones/u03avanzadodatos",
        "ev2/ut4_colecciones/u04repaso",
      ],
    },
    "poo-io-cpp": {
      rels: [
        "ev2/ut5_pooexcepcionesio/u01poobasica",
        "ev2/ut5_pooexcepcionesio/u02excepciones",
        "ev2/ut5_pooexcepcionesio/u03ficherosio",
        "ev2/ut5_pooexcepcionesio/u04repaso",
      ],
    },
    "herencia-cpp": {
      rels: ["ev3/ut6_pooavanzadaestructuras/u01herenciapolimorfismo"],
    },
    "persistencia-stl-cpp": { rels: ["ev3/ut7_persistenciastl"] },
    "sdl-cpp": { rels: ["ev3/ut8_frameworks/u01sdl"] },
    "lambdas-cpp": {
      rels: ["ev3/ut9_programacionfuncional/u01lambda"],
    },
  };

const CPP_CONFIG: MaterialLangConfig = {
  lang: "cpp",
  extensiones: [".cpp", ".h", ".hpp"],
  porSlug: MATERIAL_CPP_POR_SLUG,
};

const api = createMaterialApi(CPP_CONFIG);

export function getMaterialPaqueteCpp(temaSlug: string): MaterialPaquete | null {
  return api.getMaterialPaquete(temaSlug);
}

export function tieneMaterialCpp(temaSlug: string): boolean {
  return api.tieneMaterial(temaSlug);
}
