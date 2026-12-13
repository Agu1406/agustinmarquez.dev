/**
 * Copia monaco-editor/min/vs → public/monaco/vs (mismo origen; CSP sin CDN).
 * Artefacto regenerable; no versionar public/monaco.
 */
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "node_modules", "monaco-editor", "min", "vs");
const dest = join(root, "public", "monaco", "vs");

if (!existsSync(src)) {
  console.error(
    "Falta node_modules/monaco-editor/min/vs. Ejecuta npm install en frontend/.",
  );
  process.exit(1);
}

mkdirSync(join(root, "public", "monaco"), { recursive: true });
rmSync(dest, { recursive: true, force: true });
cpSync(src, dest, { recursive: true });
console.log("OK public/monaco/vs");
