/**
 * Genera frontend/app/lib/teoria/temarios/python.ts desde material/python.
 * Uso (desde frontend/): node scripts/material-to-teoria-python.mjs
 */
import path from "node:path";
import {
  blocksFromRels,
  estimateMinutes,
  materialSrc,
  REPO,
  writeTemario,
} from "./material-to-teoria-shared.mjs";

const TEMAS = [
  {
    slug: "fundamentos-python",
    orden: 1,
    evaluacion: "EV1",
    unidad: "UT1 · Fundamentos Python",
    titulo: "Fundamentos y entorno",
    nivel: "Principiante",
    rels: [
      "ev1/ut1_fundamentospython/u01entornopython",
      "ev1/ut1_fundamentospython/u02tiposvariables",
      "ev1/ut1_fundamentospython/u03inputcomentarios",
    ],
  },
  {
    slug: "control-flujo-python",
    orden: 2,
    evaluacion: "EV1",
    unidad: "UT2 · Control de flujo y funciones",
    titulo: "Control de flujo y funciones",
    nivel: "Principiante",
    rels: [
      "ev1/ut2_controlflujometodos/u01condicionales",
      "ev1/ut2_controlflujometodos/u02bucles",
      "ev1/ut2_controlflujometodos/u03funciones",
      "ev1/ut2_controlflujometodos/u04validacionentrada",
      "ev1/ut2_controlflujometodos/u05repaso",
    ],
  },
  {
    slug: "strings-python",
    orden: 3,
    evaluacion: "EV1",
    unidad: "UT3 · Strings",
    titulo: "Strings",
    nivel: "Principiante",
    rels: ["ev1/ut3_strings"],
  },
  {
    slug: "colecciones-python",
    orden: 4,
    evaluacion: "EV2",
    unidad: "UT4 · Colecciones",
    titulo: "Colecciones y datos",
    nivel: "Intermedio",
    rels: [
      "ev2/ut4_colecciones/u01listas",
      "ev2/ut4_colecciones/u02tuplas",
      "ev2/ut4_colecciones/u03diccionarios",
      "ev2/ut4_colecciones/u04numpy",
      "ev2/ut4_colecciones/u05pandas",
      "ev2/ut4_colecciones/u06repaso",
    ],
  },
  {
    slug: "poo-io-python",
    orden: 5,
    evaluacion: "EV2",
    unidad: "UT5 · POO, excepciones e I/O",
    titulo: "POO, excepciones e I/O",
    nivel: "Intermedio",
    rels: [
      "ev2/ut5_pooexcepcionesio/u01poobasica",
      "ev2/ut5_pooexcepcionesio/u02excepciones",
      "ev2/ut5_pooexcepcionesio/u03ficherosio",
    ],
  },
  {
    slug: "poo-avanzada-python",
    orden: 6,
    evaluacion: "EV3",
    unidad: "UT6 · POO avanzada",
    titulo: "Herencia y ABC",
    nivel: "Avanzado",
    rels: [
      "ev3/ut6_pooavanzadaestructuras/u01herenciapolimorfismo",
      "ev3/ut6_pooavanzadaestructuras/u02coleccionesestructuras",
      "ev3/ut6_pooavanzadaestructuras/u03concurrenciamultihilo",
      "ev3/ut6_pooavanzadaestructuras/u04repaso",
    ],
  },
  {
    slug: "persistencia-python",
    orden: 7,
    evaluacion: "EV3",
    unidad: "UT7 · Persistencia",
    titulo: "SQLite y persistencia",
    nivel: "Avanzado",
    rels: [
      "ev3/ut7_persistenciaapi/u01sqlite",
      "ev3/ut7_persistenciaapi/u02basesdatos",
      "ev3/ut7_persistenciaapi/u03pooavanzado",
      "ev3/ut7_persistenciaapi/u04orm",
      "ev3/ut7_persistenciaapi/u05repaso",
    ],
  },
  {
    slug: "flask-python",
    orden: 8,
    evaluacion: "EV3",
    unidad: "UT8 · Frameworks web",
    titulo: "Flask intro",
    nivel: "Avanzado",
    rels: [
      "ev3/ut8_frameworksweb/u01flask",
      "ev3/ut8_frameworksweb/u02repaso",
    ],
  },
  {
    slug: "funcional-python",
    orden: 9,
    evaluacion: "EV3",
    unidad: "UT9 · Programación funcional",
    titulo: "Lambdas y flujos",
    nivel: "Avanzado",
    rels: [
      "ev3/ut9_programacionfuncional/pf/u01lambda",
      "ev3/ut9_programacionfuncional/pf/u02streams",
      "ev3/ut9_programacionfuncional/pf/u03optional",
      "ev3/ut9_programacionfuncional/pf/u04principios",
      "ev3/ut9_programacionfuncional/pf/u05repaso",
    ],
  },
];

const EXTS = [".py"];
const src = materialSrc("python");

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
  outPath: path.join(REPO, "frontend/app/lib/teoria/temarios/python.ts"),
  langSlug: "python",
  titulo: "Python",
  descripcion:
    "Python 3 con paridad pedagógica al módulo de programación: fundamentos, colecciones, POO, persistencia, Flask intro y funcional. Alineado con material/python.",
  alcanceTitulo: "Temario de Python",
  alcanceLead:
    "Tres evaluaciones (EV1–EV3) espejo del material de aula (RD 566/2024 como referencia). Abajo, el temario generado desde disco.",
  evaluacionesImport: "PYTHON_EVALUACIONES",
  temas,
});
