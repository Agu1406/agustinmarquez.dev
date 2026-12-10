import fs from "node:fs";
import path from "node:path";
import type { ZipEntry } from "../zipStore";

const LANGS = ["java", "cpp", "python"] as const;
export type EsqueletoLang = (typeof LANGS)[number];

function esqueletoRoot(lang: EsqueletoLang): string | null {
  const candidatos = [
    path.join(process.cwd(), "material", lang, "esqueleto"),
    path.join(process.cwd(), "..", "material", lang, "esqueleto"),
  ];
  for (const candidato of candidatos) {
    if (fs.existsSync(candidato) && fs.statSync(candidato).isDirectory()) {
      return candidato;
    }
  }
  return null;
}

/**
 * Recorre material/<lang>/esqueleto (incluye .gitkeep para carpetas vacías).
 * Rutas ZIP relativas a la carpeta esqueleto.
 */
export function listarEsqueleto(lang: EsqueletoLang): ZipEntry[] | null {
  const root = esqueletoRoot(lang);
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

/** @deprecated Preferir listarEsqueleto("java"). */
export function listarEsqueletoJava(): ZipEntry[] | null {
  return listarEsqueleto("java");
}
