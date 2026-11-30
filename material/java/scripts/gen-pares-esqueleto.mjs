/**
 * Genera pares E01–ENN Pendiente/Resuelto esqueleto + opcional teoría.
 * node scripts/gen-pares-esqueleto.mjs --pkg=ev3.ut8...u01spring --dir=... --from=1 --to=10 --names=IoC,DI,...
 */
import fs from "node:fs";
import path from "node:path";

const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, "").split("=");
    return [k, v];
  }),
);

const pkg = args.pkg;
const dir = args.dir;
const from = Number(args.from || 1);
const to = Number(args.to || 10);
const names = (args.names || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const author = `/**
 * OBJETIVO: PLACEHOLDER — completar enunciado.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */`;

const authorR = `/**
 * OBJETIVO: PLACEHOLDER — completar enunciado.
 *
 * SOLUCIÓN: PLACEHOLDER.
 *
 * @author Agustin. A. Marquez. Pina
 * @since 30/11/2026
 * @see <a href="mailto:agu1406@outlook.es">agu1406@outlook.es</a>
 * @see <a href="https://github.com/Agu1406/ClasesParticulares">Repositorio GitHub</a>
 * @see <a href="https://agustinmarquez.dev">Sitio web</a>
 */`;

const pendDir = path.join(dir, "ejercicios/pendientes");
const resDir = path.join(dir, "ejercicios/resueltos");
fs.mkdirSync(pendDir, { recursive: true });
fs.mkdirSync(resDir, { recursive: true });

let idx = 0;
for (let n = from; n <= to; n++) {
  const nn = String(n).padStart(2, "0");
  const label = names[idx] || `Ejercicio${nn}`;
  idx++;
  const base = `E${nn}_${label}`;
  const pName = `${base}_Pendiente`;
  const rName = `${base}_Resuelto`;
  const pPath = path.join(pendDir, `${pName}.java`);
  const rPath = path.join(resDir, `${rName}.java`);
  if (!fs.existsSync(pPath)) {
    fs.writeFileSync(
      pPath,
      `package ${pkg}.ejercicios.pendientes;\n\n${author}\npublic class ${pName} {\n    public static void main(String[] args) {\n        // TODO\n    }\n}\n`,
    );
  }
  if (!fs.existsSync(rPath)) {
    fs.writeFileSync(
      rPath,
      `package ${pkg}.ejercicios.resueltos;\n\n${authorR}\npublic class ${rName} {\n    public static void main(String[] args) {\n        // TODO: completar solucion\n    }\n}\n`,
    );
  }
}
console.log(`OK ${pkg} E${from}-E${to}`);
