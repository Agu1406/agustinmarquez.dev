import fs from "node:fs";
import path from "node:path";
import type { ZipEntry } from "../zipStore";

function esqueletoRoot(): string | null {
  const candidatos = [
    path.join(process.cwd(), "material", "java", "esqueleto"),
    path.join(process.cwd(), "..", "material", "java", "esqueleto"),
  ];
  for (const candidato of candidatos) {
    if (fs.existsSync(candidato) && fs.statSync(candidato).isDirectory()) {
      return candidato;
    }
  }
  return null;
}

/**
 * Recorre material/java/esqueleto (incluye .gitkeep para carpetas vacías).
 * Rutas ZIP relativas a la carpeta esqueleto.
 */
export function listarEsqueletoJava(): ZipEntry[] | null {
  const root = esqueletoRoot();
  if (!root) return null;

  const entries: ZipEntry[] = [];

  function walk(dir: string): void {
    for (const nombre of fs.readdirSync(dir)) {
      if (nombre === "." || nombre === "..") continue;
      const abs = path.join(dir, nombre);
      const st = fs.statSync(abs);
      if (st.isDirectory()) {
        walk(abs);
        continue;
      }
      if (!st.isFile()) continue;
      const rel = path.relative(root!, abs).split(path.sep).join("/");
      entries.push({ nombre: rel, datos: fs.readFileSync(abs) });
    }
  }

  walk(root);
  entries.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
  return entries.length > 0 ? entries : null;
}
