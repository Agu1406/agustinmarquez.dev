import {
  createMaterialApi,
  type MaterialLangConfig,
  type MaterialPaquete,
} from "./materialCore";

export type {
  ExplicacionTeoria,
  MaterialArchivo,
  MaterialEjercicioPar,
  MaterialPaquete,
  MaterialPackId,
  MaterialPractica,
} from "./materialCore";

export {
  contarPacks,
  etiquetaTeoriaLegible,
  listarArchivosPorPacks,
  listarPendientesDescarga,
  listarPracticasDescarga,
  listarResueltosDescarga,
  MATERIAL_PACK_IDS,
  parsePacksQuery,
  partesNombreMaterial,
  tituloEjercicioLegible,
} from "./materialCore";

/** Slug web → rutas relativas a `material/java/src`. */
export const MATERIAL_JAVA_POR_SLUG: Record<string, { rels: readonly string[] }> =
  {
    "entorno-jvm-jdk": { rels: ["ev1/ut1_fundamentosjava/u01entornojvmjdk"] },
    "tipos-variables-conversion": {
      rels: ["ev1/ut1_fundamentosjava/u02tiposvariablesconversion"],
    },
    comentarios: { rels: ["ev1/ut1_fundamentosjava/u03comentariosestilo"] },
    "operadores-y-basicos": {
      rels: ["ev1/ut2_controlflujometodos/u01operadoresybasicos"],
    },
    condicionales: { rels: ["ev1/ut2_controlflujometodos/u02condicionales"] },
    bucles: { rels: ["ev1/ut2_controlflujometodos/u03bucles"] },
    metodos: { rels: ["ev1/ut2_controlflujometodos/u04metodos"] },
    "repaso-control-flujo": { rels: ["ev1/ut2_controlflujometodos/u05repaso"] },
    "depuracion-aserciones": {
      rels: ["ev1/ut2_controlflujometodos/u06depuracionaserciones"],
    },
    "strings-y-envolventes": { rels: ["ev1/ut3_stringsyenvolventes"] },
    arrays: { rels: ["ev2/ut4_colecciones/u01arrays"] },
    "arraylist-y-mapas": { rels: ["ev2/ut4_colecciones/u02arraylistymapas"] },
    "estructuras-avanzadas": {
      rels: ["ev2/ut4_colecciones/u03avanzadodatos"],
    },
    "repaso-colecciones": { rels: ["ev2/ut4_colecciones/u04repaso"] },
    "poo-basica": { rels: ["ev2/ut5_pooexcepcionesio/u01poobasica"] },
    excepciones: { rels: ["ev2/ut5_pooexcepcionesio/u02excepciones"] },
    "ficheros-io": { rels: ["ev2/ut5_pooexcepcionesio/u03ficherosio"] },
    "gui-eventos-basico": {
      rels: ["ev2/ut5_pooexcepcionesio/u04guieventosbasico"],
    },
    "repaso-poo-io": { rels: ["ev2/ut5_pooexcepcionesio/u05repaso"] },
    herencia: { rels: ["ev3/ut6_pooavanzadaestructuras/u01herencia"] },
    polimorfismo: { rels: ["ev3/ut6_pooavanzadaestructuras/u02polimorfismo"] },
    abstraccion: { rels: ["ev3/ut6_pooavanzadaestructuras/u03abstraccion"] },
    interfaces: { rels: ["ev3/ut6_pooavanzadaestructuras/u04interfaces"] },
    "colecciones-estructuras": {
      rels: ["ev3/ut6_pooavanzadaestructuras/u05coleccionesestructuras"],
    },
    concurrencia: {
      rels: ["ev3/ut6_pooavanzadaestructuras/u06concurrenciamultihilo"],
    },
    "repaso-poo-avanzada": {
      rels: ["ev3/ut6_pooavanzadaestructuras/u07repaso"],
    },
    "examenes-poo-avanzada": {
      rels: ["ev3/ut6_pooavanzadaestructuras/u08examenes"],
    },
    jdbc: { rels: ["ev3/ut7_persistenciajdbcapi/u01jdbc"] },
    "bases-de-datos": { rels: ["ev3/ut7_persistenciajdbcapi/u02basesdatos"] },
    "poo-avanzado-persistencia": {
      rels: ["ev3/ut7_persistenciajdbcapi/u03pooavanzado"],
    },
    bdoo: { rels: ["ev3/ut7_persistenciajdbcapi/u04bdoo"] },
    "repaso-persistencia": { rels: ["ev3/ut7_persistenciajdbcapi/u05repaso"] },
    spring: { rels: ["ev3/ut8_frameworksspring/u01spring"] },
    "repaso-spring": { rels: ["ev3/ut8_frameworksspring/u02repaso"] },
    lambdas: { rels: ["ev3/ut9_programacionfuncional/pf/u01lambda"] },
    streams: { rels: ["ev3/ut9_programacionfuncional/pf/u02streams"] },
    optional: { rels: ["ev3/ut9_programacionfuncional/pf/u03optional"] },
    "principios-funcionales": {
      rels: ["ev3/ut9_programacionfuncional/pf/u04principios"],
    },
    "repaso-funcional": {
      rels: ["ev3/ut9_programacionfuncional/pf/u05repaso"],
    },
  };

const JAVA_CONFIG: MaterialLangConfig = {
  lang: "java",
  extensiones: [".java"],
  porSlug: MATERIAL_JAVA_POR_SLUG,
};

const api = createMaterialApi(JAVA_CONFIG);

export function getMaterialPaquete(temaSlug: string): MaterialPaquete | null {
  return api.getMaterialPaquete(temaSlug);
}

export function tieneMaterialJava(temaSlug: string): boolean {
  return api.tieneMaterial(temaSlug);
}
