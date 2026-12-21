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

function pdfDelPack(dir: string): string | null {
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return null;
  const hallado = fs
    .readdirSync(dir)
    .find((nombre) =>
      /^madrid-agustinmarquezdev-python-ex\d-e\d{2}-[a-z0-9-]+\.pdf$/i.test(
        nombre,
      ),
    );
  return hallado ?? null;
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

const EV_DIRS: readonly { ev: ExamenPack["ev"]; rel: string }[] = [
  { ev: "EV1", rel: path.join("ev1", "EX1") },
  { ev: "EV2", rel: path.join("ev2", "EX2") },
  { ev: "EV3", rel: path.join("ev3", "EX3") },
];

function listarPacks(): ExamenPack[] {
  const root = srcRoot();
  if (!root) return [];

  const packs: ExamenPack[] = [];

  for (const { ev, rel } of EV_DIRS) {
    const base = path.join(root, rel);
    if (!fs.existsSync(base) || !fs.statSync(base).isDirectory()) continue;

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
      const slug = `${ev.toLowerCase()}-${slugify(carpeta)}`;
      const pdf = pdfDelPack(abs);
      packs.push({
        slug,
        ev,
        titulo: tituloDesdeCarpeta(carpeta),
        enunciado: enunciadoPlano(md),
        enunciadoPdf: pdf ?? undefined,
        ejercicios,
      });
    }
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

export function rutaPdfExamenPython(
  slug: string,
): { abs: string; nombre: string } | undefined {
  const pack = getExamenPython(slug);
  if (!pack?.enunciadoPdf) return undefined;

  const root = srcRoot();
  if (!root) return undefined;

  const relPorEv: Record<ExamenPack["ev"], string> = {
    EV1: path.join("ev1", "EX1"),
    EV2: path.join("ev2", "EX2"),
    EV3: path.join("ev3", "EX3"),
  };
  const base = path.join(root, relPorEv[pack.ev]);
  if (!fs.existsSync(base) || !fs.statSync(base).isDirectory()) return undefined;

  const carpeta = fs
    .readdirSync(base, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^E\d+/i.test(d.name))
    .map((d) => d.name)
    .find((nombre) => `${pack.ev.toLowerCase()}-${slugify(nombre)}` === slug);
  if (!carpeta) return undefined;

  const abs = path.resolve(base, carpeta, pack.enunciadoPdf);
  const raiz = path.resolve(root);
  if (!abs.startsWith(raiz + path.sep)) return undefined;
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return undefined;
  return { abs, nombre: pack.enunciadoPdf };
}
