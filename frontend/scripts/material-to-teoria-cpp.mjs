/**
 * Genera frontend/app/lib/teoria/temarios/cpp.ts desde material/cpp.
 * Uso (desde frontend/): node scripts/material-to-teoria-cpp.mjs
 */
import path from "node:path";
import {
  blocksFromRels,
  estimateMinutes,
  materialSrc,
  REPO,
  writeTemario,
} from "./material-to-teoria-shared.mjs";

/** Orden y metadatos web (slugs estables). rels = carpetas bajo material/cpp/src. */
const TEMAS = [
  {
    slug: "fundamentos-cpp",
    orden: 1,
    evaluacion: "EV1",
    unidad: "UT1 · Fundamentos C++",
    titulo: "Fundamentos y entorno",
    nivel: "Principiante",
    rels: [
      "ev1/ut1_fundamentoscpp/u01entornocompilador",
      "ev1/ut1_fundamentoscpp/u02tiposvariables",
      "ev1/ut1_fundamentoscpp/u03comentariosentrada",
    ],
  },
  {
    slug: "control-flujo-cpp",
    orden: 2,
    evaluacion: "EV1",
    unidad: "UT2 · Control de flujo y funciones",
    titulo: "Control de flujo y funciones",
    nivel: "Principiante",
    rels: [
      "ev1/ut2_controlflujometodos/u01operadoresybasicos",
      "ev1/ut2_controlflujometodos/u02condicionales",
      "ev1/ut2_controlflujometodos/u03bucles",
      "ev1/ut2_controlflujometodos/u04metodos",
      "ev1/ut2_controlflujometodos/u05repaso",
    ],
  },
  {
    slug: "strings-cpp",
    orden: 3,
    evaluacion: "EV1",
    unidad: "UT3 · Strings",
    titulo: "Strings (std::string)",
    nivel: "Principiante",
    rels: ["ev1/ut3_strings"],
  },
  {
    slug: "tipos-compuestos-cpp",
    orden: 4,
    evaluacion: "EV1",
    unidad: "UT4 · Tipos compuestos",
    titulo: "Enum, struct y referencias",
    nivel: "Principiante",
    rels: ["ev1/ut4_tiposcompuestos/u01enumstructsrefs"],
  },
  {
    slug: "punteros-memoria-cpp",
    orden: 5,
    evaluacion: "EV2",
    unidad: "UT3 · Punteros y memoria",
    titulo: "Punteros y memoria dinámica",
    nivel: "Intermedio",
    rels: ["ev2/ut3_punterosmemoria/u01punteros"],
  },
  {
    slug: "colecciones-cpp",
    orden: 6,
    evaluacion: "EV2",
    unidad: "UT4 · Colecciones STL",
    titulo: "Colecciones STL",
    nivel: "Intermedio",
    rels: [
      "ev2/ut4_colecciones/u01arrays",
      "ev2/ut4_colecciones/u02listasydiccionarios",
      "ev2/ut4_colecciones/u03avanzadodatos",
      "ev2/ut4_colecciones/u04repaso",
    ],
  },
  {
    slug: "poo-io-cpp",
    orden: 7,
    evaluacion: "EV2",
    unidad: "UT5 · POO, excepciones e I/O",
    titulo: "POO, excepciones e I/O",
    nivel: "Intermedio",
    rels: [
      "ev2/ut5_pooexcepcionesio/u01poobasica",
      "ev2/ut5_pooexcepcionesio/u02excepciones",
      "ev2/ut5_pooexcepcionesio/u03ficherosio",
      "ev2/ut5_pooexcepcionesio/u04repaso",
    ],
  },
  {
    slug: "herencia-cpp",
    orden: 8,
    evaluacion: "EV3",
    unidad: "UT6 · POO avanzada",
    titulo: "Herencia y polimorfismo",
    nivel: "Avanzado",
    rels: ["ev3/ut6_pooavanzadaestructuras/u01herenciapolimorfismo"],
  },
  {
    slug: "persistencia-stl-cpp",
    orden: 9,
    evaluacion: "EV3",
    unidad: "UT7 · Persistencia STL",
    titulo: "Persistencia y STL",
    nivel: "Avanzado",
    rels: ["ev3/ut7_persistenciastl"],
  },
  {
    slug: "sdl-cpp",
    orden: 10,
    evaluacion: "EV3",
    unidad: "UT8 · Frameworks (SDL)",
    titulo: "Introducción a SDL",
    nivel: "Avanzado",
    rels: ["ev3/ut8_frameworks/u01sdl"],
  },
  {
    slug: "lambdas-cpp",
    orden: 11,
    evaluacion: "EV3",
    unidad: "UT9 · Programación funcional",
    titulo: "Lambdas y algoritmos",
    nivel: "Avanzado",
    rels: ["ev3/ut9_programacionfuncional/u01lambda"],
  },
];

const EXTS = [".cpp", ".h", ".hpp"];
const src = materialSrc("cpp");

const temas = TEMAS.map((meta) => {
  const bloques = blocksFromRels(src, meta.rels, EXTS);
  const resumen =
    bloques.find((b) => b.kind === "p")?.texto?.slice(0, 180) ||
    meta.titulo;
  return {
    ...meta,
    resumen,
    lecturaMin: estimateMinutes(bloques),
    bloques,
  };
});

writeTemario({
  outPath: path.join(REPO, "frontend/app/lib/teoria/temarios/cpp.ts"),
  langSlug: "cpp",
  titulo: "C++",
  descripcion:
    "C++17 con iostream y STL: fundamentos, memoria, colecciones, POO y un cierre con herencia, persistencia, SDL y lambdas. Alineado con material/cpp.",
  alcanceTitulo: "Temario de C++",
  alcanceLead:
    "Tres evaluaciones (EV1–EV3) espejo del material de aula. Abajo, el temario generado desde disco.",
  evaluacionesImport: "CPP_EVALUACIONES",
  temas,
});
