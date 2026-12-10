/**
 * Núcleo compartido para material-to-teoria-cpp|python.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO = path.resolve(__dirname, "../..");
export const MAX_EJERCICIOS = 10;
export const MAX_CODE_BLOCKS = 14;

export function materialSrc(lang) {
  return path.join(REPO, "material", lang, "src");
}

export function esc(s) {
  return JSON.stringify(s ?? "");
}

export function tituloDesdeNombre(nombre) {
  const base = nombre
    .replace(/\.(cpp|h|hpp|py)$/i, "")
    .replace(/_Pendiente$/i, "")
    .replace(/_Resuelto$/i, "")
    .replace(/^introduccion$/i, "Introducción");
  const m = base.match(/^([UE])(\d+)(?:_(.+))?$/i);
  if (!m) return base.replace(/_/g, " ");
  const codigo = `${m[1].toUpperCase()}${m[2].padStart(2, "0")}`;
  const resto = (m[3] ?? "").replace(/_/g, " ");
  return resto ? `${codigo} ${resto}` : codigo;
}

function parseHeader(codigo) {
  let bloque = "";
  const jd = codigo.match(/\/\*\*([\s\S]*?)\*\//);
  const bl = codigo.match(/\/\*([\s\S]*?)\*\//);
  const doc = codigo.match(/^[\s\S]*?("""|''')([\s\S]*?)\1/);
  if (jd?.[1]) bloque = jd[1];
  else if (doc?.[2]) bloque = doc[2];
  else if (bl?.[1]) bloque = bl[1];
  else return { objetivo: "", bullets: [], parrafos: [] };

  const lineas = bloque
    .split("\n")
    .map((l) => l.replace(/^\s*\*\s?/, "").trimEnd());
  const plano = lineas.join("\n");
  const om = plano.match(
    /OBJETIVO:\s*([\s\S]*?)(?=\n\s*\n|\n\s*-\s|\n\s*TEORIA|\n\s*Autor:|$)/i,
  );
  const objetivo = (om?.[1] ?? "").replace(/\s+/g, " ").trim();
  const bullets = [];
  for (const line of lineas) {
    const m = line.trim().match(/^-\s+(.+)$/);
    if (m?.[1] && m[1].trim().length > 8) {
      bullets.push(m[1].replace(/\s+/g, " ").trim());
    }
  }
  const parrafos = [];
  for (const chunk of plano.split(/\n\s*\n/)) {
    const t = chunk.replace(/\s+/g, " ").trim();
    if (
      t.length > 40 &&
      !/^OBJETIVO/i.test(t) &&
      !/^Autor:/i.test(t) &&
      !/^- /.test(t)
    ) {
      parrafos.push(t.slice(0, 400));
    }
  }
  return { objetivo, bullets, parrafos };
}

function listarExt(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => exts.some((e) => f.toLowerCase().endsWith(e)))
    .sort((a, b) => a.localeCompare(b, "es"));
}

function listarTeoriaFiles(teoriaDir, exts) {
  const out = [];
  if (!fs.existsSync(teoriaDir)) return out;
  for (const n of listarExt(teoriaDir, exts)) {
    out.push(path.join(teoriaDir, n));
  }
  for (const ent of fs.readdirSync(teoriaDir, { withFileTypes: true })) {
    if (!ent.isDirectory() || !/^U\d+_/i.test(ent.name)) continue;
    const sub = path.join(teoriaDir, ent.name);
    for (const n of listarExt(sub, exts)) {
      out.push(path.join(sub, n));
    }
  }
  return out;
}

function collectEjercicios(subtemaDir, exts) {
  const ejDir = path.join(subtemaDir, "ejercicios");
  const pendDir = path.join(ejDir, "pendientes");
  const resDir = path.join(ejDir, "resueltos");
  const pendientes = fs.existsSync(pendDir)
    ? listarExt(pendDir, exts).map((n) => path.join(pendDir, n))
    : [];
  const exercises = [];
  for (const abs of pendientes.slice(0, MAX_EJERCICIOS)) {
    if (exercises.length >= MAX_EJERCICIOS) break;
    const nombre = path.basename(abs);
    const codigo = fs.readFileSync(abs, "utf8");
    const header = parseHeader(codigo);
    const base = nombre
      .replace(/_Pendiente\.[^.]+$/i, "")
      .replace(/_SIN_RESOLVER\.[^.]+$/i, "");
    const resName = listarExt(resDir, exts).find((n) =>
      n.replace(/_Resuelto\.[^.]+$/i, "").replace(/_RESUELTO\.[^.]+$/i, "") ===
      base,
    );
    let solucion = "// Solución en material (pareja resuelto).";
    if (resName) {
      solucion = fs.readFileSync(path.join(resDir, resName), "utf8").trim();
    }
    exercises.push({
      titulo: tituloDesdeNombre(nombre),
      dificultad: "Medio",
      enunciado:
        header.objetivo ||
        `Completa ${base} según el enunciado del material de aula.`,
      solucion,
    });
  }
  return exercises;
}

export function blocksFromRels(srcRoot, rels, exts) {
  const bloques = [];
  const seen = new Set();
  let codeCount = 0;
  const allExercises = [];

  for (const rel of rels) {
    const subtemaDir = path.join(srcRoot, ...rel.split("/"));
    if (!fs.existsSync(subtemaDir)) continue;
    const teoriaDir = path.join(subtemaDir, "teoria");
    for (const abs of listarTeoriaFiles(teoriaDir, exts)) {
      const nombre = path.basename(abs);
      const codigo = fs.readFileSync(abs, "utf8");
      const header = parseHeader(codigo);
      const h3 = tituloDesdeNombre(nombre);
      bloques.push({ kind: "h3", texto: h3 });
      if (header.objetivo) {
        const key = header.objetivo.slice(0, 50);
        if (!seen.has(key)) {
          seen.add(key);
          bloques.push({ kind: "p", texto: header.objetivo });
        }
      }
      for (const b of header.bullets.slice(0, 6)) {
        // se agrupan después
      }
      if (header.bullets.length > 0) {
        bloques.push({ kind: "ul", items: header.bullets.slice(0, 8) });
      }
      for (const p of header.parrafos.slice(0, 2)) {
        const key = p.slice(0, 50);
        if (seen.has(key)) continue;
        seen.add(key);
        bloques.push({ kind: "p", texto: p });
      }
      if (codeCount < MAX_CODE_BLOCKS && codigo.trim().length > 40) {
        bloques.push({
          kind: "code",
          archivo: nombre,
          codigo: codigo.trim(),
        });
        codeCount += 1;
      }
    }
    allExercises.push(...collectEjercicios(subtemaDir, exts));
  }

  for (const ej of allExercises.slice(0, MAX_EJERCICIOS)) {
    bloques.push({
      kind: "ejercicio",
      titulo: ej.titulo,
      dificultad: ej.dificultad,
      enunciado: ej.enunciado,
      solucion: ej.solucion,
    });
  }

  if (bloques.length === 0) {
    bloques.push({
      kind: "nota",
      titulo: "Material de aula",
      texto:
        "El detalle ejecutable está en material del monorepo. Esta página es el mapa del bloque.",
    });
  }

  return bloques;
}

export function estimateMinutes(bloques) {
  const chars = bloques.reduce((n, b) => {
    if (b.kind === "p" || b.kind === "nota") return n + (b.texto?.length ?? 0);
    if (b.kind === "code") return n + Math.min(b.codigo?.length ?? 0, 400);
    if (b.kind === "ejercicio") return n + 200;
    if (b.kind === "ul") return n + (b.items?.join("").length ?? 0);
    return n + 20;
  }, 0);
  return Math.max(10, Math.min(55, Math.round(chars / 280)));
}

export function emitBloque(b) {
  if (b.kind === "p") return `      { kind: "p", texto: ${esc(b.texto)} },`;
  if (b.kind === "h3") return `      { kind: "h3", texto: ${esc(b.texto)} },`;
  if (b.kind === "nota") {
    return `      { kind: "nota", titulo: ${esc(b.titulo)}, texto: ${esc(b.texto)} },`;
  }
  if (b.kind === "ul") {
    const items = (b.items ?? []).map((i) => esc(i)).join(", ");
    return `      { kind: "ul", items: [${items}] },`;
  }
  if (b.kind === "code") {
    return `      { kind: "code", archivo: ${esc(b.archivo)}, codigo: ${esc(b.codigo)} },`;
  }
  if (b.kind === "ejercicio") {
    return `      { kind: "ejercicio", titulo: ${esc(b.titulo)}, dificultad: ${esc(b.dificultad)}, enunciado: ${esc(b.enunciado)}, solucion: ${esc(b.solucion)} },`;
  }
  return "";
}

export function writeTemario({
  outPath,
  langSlug,
  titulo,
  descripcion,
  alcanceTitulo,
  alcanceLead,
  evaluacionesImport,
  temas,
}) {
  const temasSrc = temas
    .map((t) => {
      const bloques = t.bloques.map(emitBloque).filter(Boolean).join("\n");
      return `    {
      slug: ${esc(t.slug)},
      orden: ${t.orden},
      titulo: ${esc(t.titulo)},
      resumen: ${esc(t.resumen)},
      nivel: ${esc(t.nivel)},
      lecturaMin: ${t.lecturaMin},
      evaluacion: ${esc(t.evaluacion)},
      unidad: ${esc(t.unidad)},
      bloques: [
${bloques}
      ],
    }`;
    })
    .join(",\n");

  const body = `import { ${evaluacionesImport} } from "../${langSlug === "cpp" ? "cpp" : "python"}Evaluaciones";
import type { TeoriaTemario } from "../types";

/**
 * Temario web de ${titulo} (generado). No editar a mano.
 * frontend/scripts/material-to-teoria-${langSlug}.mjs
 */
export const temario${langSlug === "cpp" ? "Cpp" : "Python"}: TeoriaTemario = {
  slug: ${esc(langSlug)},
  titulo: ${esc(titulo)},
  descripcion: ${esc(descripcion)},
  evaluaciones: ${evaluacionesImport},
  alcanceTitulo: ${esc(alcanceTitulo)},
  alcanceLead: ${esc(alcanceLead)},
  temas: [
${temasSrc}
  ],
};
`;

  fs.writeFileSync(outPath, body, "utf8");
  console.log("OK", outPath);
  console.log("Temas:", temas.length);
}
