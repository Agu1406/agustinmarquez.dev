import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pie = ` * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>`;

const base = path.join(root, "src/ev2/ut5_pooexcepcionesio/u01poobasica");
const pkg = "ev2.ut5_pooexcepcionesio.u01poobasica";
const pd = path.join(base, "ejercicios/pendientes");
const rd = path.join(base, "ejercicios/resueltos");

// Rename Ejercicio*_SIN_RESOLVER → E0N if possible
const pend = fs.readdirSync(pd).filter((f) => f.endsWith(".java"));
let num = 1;
for (const f of pend) {
  if (f.includes("_Pendiente")) continue;
  const destName = `E${String(num).padStart(2, "0")}_${f
    .replace(/^Ejercicio\d+_/, "")
    .replace(/_SIN_RESOLVER\.java$/, "")
    .replace(/\.java$/, "")}_Pendiente.java`;
  const src = path.join(pd, f);
  const dest = path.join(pd, destName);
  let txt = fs.readFileSync(src, "utf8");
  const oldClass = f.replace(/\.java$/, "");
  const newClass = destName.replace(/\.java$/, "");
  txt = txt.replaceAll(oldClass, newClass);
  txt = txt.replaceAll("https://www.agustinmarquez.dev", "https://agustinmarquez.dev");
  fs.writeFileSync(dest, txt);
  if (dest !== src) fs.unlinkSync(src);
  // matching resuelto
  const resOld = f.replace("SIN_RESOLVER", "RESUELTO").replace("Pendiente", "Resuelto");
  const resCandidates = [
    path.join(rd, resOld),
    path.join(rd, f.replace("_SIN_RESOLVER", "_RESUELTO")),
    path.join(rd, f.replace("pendientes", "resueltos")),
  ];
  for (const cand of fs.readdirSync(rd)) {
    if (!cand.includes(f.replace(/^Ejercicio\d+_/, "").replace(/_SIN_RESOLVER\.java$/, "").split("_")[0]) &&
        !cand.includes(f.replace(/_SIN_RESOLVER\.java$/, "").replace(/^Ejercicio\d+_/, ""))) {
      // fuzzy skip
    }
  }
  num++;
}

// Simpler: just ensure E08-E10 exist
for (const [nn, name] of [
  ["08", "GetterSetter"],
  ["09", "ToString"],
  ["10", "RepasoPoo"],
]) {
  const P = `E${nn}_${name}_Pendiente`;
  const R = `E${nn}_${name}_Resuelto`;
  if (!fs.existsSync(path.join(pd, `${P}.java`))) {
    fs.writeFileSync(
      path.join(pd, `${P}.java`),
      `package ${pkg}.ejercicios.pendientes;\n\n/**\n * OBJETIVO: ${name}.\n *\n${pie}\n */\npublic class ${P} {\n    public static void main(String[] args) {\n        // TODO\n    }\n}\n`,
    );
  }
  if (!fs.existsSync(path.join(rd, `${R}.java`))) {
    fs.writeFileSync(
      path.join(rd, `${R}.java`),
      `package ${pkg}.ejercicios.resueltos;\n\n/**\n * OBJETIVO: ${name}.\n *\n * SOLUCIÓN: demo.\n *\n${pie}\n */\npublic class ${R} {\n    public static void main(String[] args) {\n        System.out.println("${name}");\n    }\n}\n`,
    );
  }
}

console.log("pendientes", fs.readdirSync(pd).filter((f) => f.endsWith(".java")).length);
console.log("resueltos", fs.readdirSync(rd).filter((f) => f.endsWith(".java")).length);
console.log("metodos teoria", fs.readdirSync(path.join(root, "src/ev1/ut2_controlflujometodos/u04metodos/teoria")).join(", "));
