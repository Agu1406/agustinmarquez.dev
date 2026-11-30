import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function renameJava(dir, mapFn) {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".java"))) {
    const neu = mapFn(f);
    if (!neu || neu === f) continue;
    const src = path.join(dir, f);
    const dest = path.join(dir, neu);
    let txt = fs.readFileSync(src, "utf8");
    const oldC = f.replace(/\.java$/, "");
    const newC = neu.replace(/\.java$/, "");
    txt = txt.replaceAll(oldC, newC);
    txt = txt.replaceAll("https://www.agustinmarquez.dev", "https://agustinmarquez.dev");
    // package folder suffix
    if (dir.includes("pendientes") && !txt.includes(".pendientes")) {
      /* keep */
    }
    fs.writeFileSync(dest, txt);
    if (dest !== src) fs.unlinkSync(src);
    console.log(f, "->", neu);
  }
}

// POO resueltos
const pooR = path.join(root, "src/ev2/ut5_pooexcepcionesio/u01poobasica/ejercicios/resueltos");
const pooMap = {
  "Ejercicio1_ClaseYObjeto_RESUELTO.java": "E01_ClaseYObjeto_Resuelto.java",
  "Ejercicio1_ConstructoresBasicos_RESUELTO.java": "E02_ConstructoresBasicos_Resuelto.java",
  "Ejercicio1_EncapsulamientoCuenta_RESUELTO.java": "E03_EncapsulamientoCuenta_Resuelto.java",
  "Ejercicio1_EstaticoContador_RESUELTO.java": "E04_EstaticoContador_Resuelto.java",
  "Ejercicio1_InstanciasIndependientes_RESUELTO.java": "E05_InstanciasIndependientes_Resuelto.java",
  "Ejercicio1_MetodosBasicos_RESUELTO.java": "E06_MetodosBasicos_Resuelto.java",
  "Ejercicio1_ObjetosPersona_RESUELTO.java": "E07_ObjetosPersona_Resuelto.java",
};
renameJava(pooR, (f) => pooMap[f] || null);

// Ficheros P/R
const fichP = path.join(root, "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/pendientes");
const fichR = path.join(root, "src/ev2/ut5_pooexcepcionesio/u03ficherosio/ejercicios/resueltos");
renameJava(fichP, (f) => {
  const m = f.match(/^Ejercicio(\d+)_InputOutputFicheros_SIN_RESOLVER\.java$/);
  if (!m) return null;
  return `E${m[1].padStart(2, "0")}_InputOutputFicheros_Pendiente.java`;
});
renameJava(fichR, (f) => {
  const m = f.match(/^Ejercicio(\d+)_InputOutputFicheros_RESUELTO\.java$/);
  if (!m) return null;
  return `E${m[1].padStart(2, "0")}_InputOutputFicheros_Resuelto.java`;
});

// Excepciones leftover Ejercicio → E
const exP = path.join(root, "src/ev2/ut5_pooexcepcionesio/u02excepciones/ejercicios/pendientes");
const exR = path.join(root, "src/ev2/ut5_pooexcepcionesio/u02excepciones/ejercicios/resueltos");
renameJava(exP, (f) => {
  const m = f.match(/^Ejercicio(\d+)_(.+)_SIN_RESOLVER\.java$/);
  if (!m) return null;
  return `E${m[1].padStart(2, "0")}_${m[2]}_Pendiente.java`;
});
renameJava(exR, (f) => {
  const m = f.match(/^Ejercicio(\d+)_(.+)_RESUELTO\.java$/);
  if (!m) return null;
  return `E${m[1].padStart(2, "0")}_${m[2]}_Resuelto.java`;
});

console.log("done naming fix");
