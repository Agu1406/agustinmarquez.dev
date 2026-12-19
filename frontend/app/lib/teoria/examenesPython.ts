import fs from "node:fs";
import path from "node:path";
import {
  enunciadoPlano,
  type ExamenEjercicio,
  type ExamenPack,
} from "./examenesJava";

function srcRoot(): string | null {
  const candidatos = [
    path.join(process.cwd(), "material", "python", "src"),
    path.join(process.cwd(), "..", "material", "python", "src"),
  ];
  for (const candidato of candidatos) {
    if (fs.existsSync(candidato) && fs.statSync(candidato).isDirectory()) {
      return candidato;
    }
  }
  return null;
}

function slugify(raw: string): string {
  return raw
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function tituloDesdeCarpeta(nombre: string): string {
  const match = nombre.match(/^(E\d+)_(.+)$/i);
  const cuerpo = (match?.[2] ?? nombre)
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .trim();
  if (match?.[1]) return `${match[1]} · ${cuerpo}`;
  return cuerpo;
}

function leerSiExiste(abs: string): string | null {
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return null;
  return fs.readFileSync(abs, "utf8");
}

function archivoPorSufijo(dir: string, sufijo: string): string | null {
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return null;
  const hallado = fs
    .readdirSync(dir)
    .find((nombre) => nombre.endsWith(sufijo));
  return hallado ?? null;
}

function ejerciciosEnDir(dir: string): ExamenEjercicio[] {
  const out: ExamenEjercicio[] = [];
  const hijos = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b, "es", { numeric: true }));

  for (const hijo of hijos) {
    const sub = path.join(dir, hijo);
    const pendienteNombre = archivoPorSufijo(sub, "_Pendiente.py");
    if (!pendienteNombre) continue;
    const pendiente = leerSiExiste(path.join(sub, pendienteNombre));
    if (!pendiente) continue;
    const resueltoNombre = archivoPorSufijo(sub, "_Resuelto.py");
    const resuelto = resueltoNombre
      ? leerSiExiste(path.join(sub, resueltoNombre))
      : null;
    out.push({
      id: slugify(hijo),
      titulo: tituloDesdeCarpeta(hijo),
      pendiente: { nombre: pendienteNombre, codigo: pendiente },
      resuelto:
        resuelto && resueltoNombre
          ? { nombre: resueltoNombre, codigo: resuelto }
          : undefined,
    });
  }

  return out;
}

function evDesdeCarpeta(nombre: string): ExamenPack["ev"] {
  return /RA246/i.test(nombre) ? "EV2" : "EV1";
}

function listarPacks(): ExamenPack[] {
  const root = srcRoot();
  if (!root) return [];

  const base = path.join(root, "ev4");
  if (!fs.existsSync(base) || !fs.statSync(base).isDirectory()) return [];

  const packs: ExamenPack[] = [];
  const carpetas = fs
    .readdirSync(base, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^E\d+/i.test(d.name))
    .map((d) => d.name)
    .sort((a, b) => a.localeCompare(b, "es", { numeric: true }));

  for (const carpeta of carpetas) {
    const abs = path.join(base, carpeta);
    const ejercicios = ejerciciosEnDir(abs);
    if (ejercicios.length === 0) continue;

    const md = leerSiExiste(path.join(abs, "enunciado.md")) ?? "";
    const ev = evDesdeCarpeta(carpeta);
    const slug = `${ev.toLowerCase()}-${slugify(carpeta)}`;
    packs.push({
      slug,
      ev,
      titulo: tituloDesdeCarpeta(carpeta),
      enunciado: enunciadoPlano(md),
      ejercicios,
    });
  }

  return packs;
}

let cache: ExamenPack[] | null = null;

export function listarExamenesPython(): readonly ExamenPack[] {
  if (!cache) cache = listarPacks();
  return cache;
}

export function getExamenPython(slug: string): ExamenPack | undefined {
  return listarExamenesPython().find((p) => p.slug === slug);
}
