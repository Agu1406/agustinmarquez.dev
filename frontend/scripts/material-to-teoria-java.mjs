/**
 * Genera frontend/app/lib/teoria/temarios/java.ts desde material/java (carpetas teoria).
 * Incluye hasta 4 pares pendiente/resuelto por subtema.
 *
 * Uso (desde frontend/): node scripts/material-to-teoria-java.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(__dirname, "../..");
const JAVA_SRC = path.join(REPO, "material/java/src");
const OUT = path.join(REPO, "frontend/app/lib/teoria/temarios/java.ts");
const MAX_EJERCICIOS = 10;

/** Alineado con frontend/app/lib/teoria/titulosMaterial.ts (sin deps TS). */
const PARTICULAS = new Set([
  "y",
  "de",
  "del",
  "la",
  "el",
  "en",
  "a",
  "al",
  "un",
  "una",
  "o",
  "u",
]);

function humanizarCamel(trozo) {
  const palabras = trozo
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-z])(\d)/g, "$1 $2")
    .replace(/(\d)([A-Za-z])/g, "$1 $2")
    .split(/\s+/)
    .filter(Boolean);

  return palabras
    .map((palabra, indice) => {
      const baja = palabra.toLocaleLowerCase("es");
      if (indice > 0 && PARTICULAS.has(baja)) return baja;
      return baja.charAt(0).toLocaleUpperCase("es") + baja.slice(1);
    })
    .join(" ");
}

/** `U01_Programa1.java` → «U01 Programa 1». */
function tituloTemarioDesdeNombre(nombreOBase) {
  const base = nombreOBase
    .replace(/\.java$/i, "")
    .replace(/_Pendiente$/i, "")
    .replace(/_SIN_RESOLVER$/i, "")
    .replace(/_Resuelto$/i, "")
    .replace(/_RESUELTO$/i, "");

  const match = base.match(/^([UE])(\d+)(?:_(.+))?$/i);
  if (!match) {
    return humanizarCamel(base.replace(/_/g, " ")) || base;
  }
  const letra = (match[1] ?? "U").toUpperCase();
  const digitos = match[2] ?? "0";
  const resto = match[3] ?? "";
  const codigo = `${letra}${digitos.padStart(2, "0")}`;
  if (!resto) return codigo;
  return `${codigo} ${humanizarCamel(resto)}`;
}

/** Metadatos por carpeta de subtema (o UT3). */
const META = {
  u01entornojvmjdk: {
    slug: "entorno-jvm-jdk",
    titulo: "Entorno, JVM y JDK",
    unidad: "UT1 · Elementos de un programa",
    evaluacion: "EV1",
    nivel: "Principiante",
  },
  u02tiposvariablesconversion: {
    slug: "tipos-variables-conversion",
    titulo: "Variables y tipos",
    unidad: "UT1 · Elementos de un programa",
    evaluacion: "EV1",
    nivel: "Principiante",
  },
  u03comentariosestilo: {
    slug: "comentarios",
    titulo: "Comentarios y estilo",
    unidad: "UT1 · Elementos de un programa",
    evaluacion: "EV1",
    nivel: "Principiante",
  },
  u01operadoresybasicos: {
    slug: "operadores-y-basicos",
    titulo: "Operadores y básicos",
    unidad: "UT2 · Control de flujo y métodos",
    evaluacion: "EV1",
    nivel: "Principiante",
  },
  u02condicionales: {
    slug: "condicionales",
    titulo: "Condicionales",
    unidad: "UT2 · Control de flujo y métodos",
    evaluacion: "EV1",
    nivel: "Principiante",
  },
  u03bucles: {
    slug: "bucles",
    titulo: "Bucles",
    unidad: "UT2 · Control de flujo y métodos",
    evaluacion: "EV1",
    nivel: "Intermedio",
  },
  u04metodos: {
    slug: "metodos",
    titulo: "Métodos",
    unidad: "UT2 · Control de flujo y métodos",
    evaluacion: "EV1",
    nivel: "Intermedio",
  },
  u05repaso: {
    slug: "repaso-control-flujo",
    titulo: "Repaso de control de flujo",
    unidad: "UT2 · Control de flujo y métodos",
    evaluacion: "EV1",
    nivel: "Intermedio",
  },
  u06depuracionaserciones: {
    slug: "depuracion-aserciones",
    titulo: "Depuración y aserciones",
    unidad: "UT2 · Control de flujo y métodos",
    evaluacion: "EV1",
    nivel: "Intermedio",
  },
  ut3_stringsyenvolventes: {
    slug: "strings-y-envolventes",
    titulo: "Strings y envolventes",
    unidad: "UT3 · Strings y envolventes",
    evaluacion: "EV1",
    nivel: "Intermedio",
  },
  u01arrays: {
    slug: "arrays",
    titulo: "Arrays",
    unidad: "UT4 · Colecciones",
    evaluacion: "EV2",
    nivel: "Intermedio",
  },
  u02arraylistymapas: {
    slug: "arraylist-y-mapas",
    titulo: "ArrayList y mapas",
    unidad: "UT4 · Colecciones",
    evaluacion: "EV2",
    nivel: "Intermedio",
  },
  u03avanzadodatos: {
    slug: "estructuras-avanzadas",
    titulo: "Estructuras de datos avanzadas",
    unidad: "UT4 · Colecciones",
    evaluacion: "EV2",
    nivel: "Avanzado",
  },
  u04repaso: {
    slug: "repaso-colecciones",
    titulo: "Repaso de colecciones",
    unidad: "UT4 · Colecciones",
    evaluacion: "EV2",
    nivel: "Intermedio",
  },
  u01poobasica: {
    slug: "poo-basica",
    titulo: "POO básica",
    unidad: "UT5 · POO, excepciones e I/O",
    evaluacion: "EV2",
    nivel: "Intermedio",
  },
  u02excepciones: {
    slug: "excepciones",
    titulo: "Excepciones",
    unidad: "UT5 · POO, excepciones e I/O",
    evaluacion: "EV2",
    nivel: "Intermedio",
  },
  u03ficherosio: {
    slug: "ficheros-io",
    titulo: "Ficheros e I/O",
    unidad: "UT5 · POO, excepciones e I/O",
    evaluacion: "EV2",
    nivel: "Intermedio",
  },
  u04guieventosbasico: {
    slug: "gui-eventos-basico",
    titulo: "GUI y eventos básicos",
    unidad: "UT5 · POO, excepciones e I/O",
    evaluacion: "EV2",
    nivel: "Intermedio",
  },
  u05repaso_ut5: {
    slug: "repaso-poo-io",
    titulo: "Repaso de POO e I/O",
    unidad: "UT5 · POO, excepciones e I/O",
    evaluacion: "EV2",
    nivel: "Intermedio",
  },
  u01herencia: {
    slug: "herencia",
    titulo: "Herencia",
    unidad: "UT6 · POO avanzada",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u02polimorfismo: {
    slug: "polimorfismo",
    titulo: "Polimorfismo",
    unidad: "UT6 · POO avanzada",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u03abstraccion: {
    slug: "abstraccion",
    titulo: "Abstracción",
    unidad: "UT6 · POO avanzada",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u04interfaces: {
    slug: "interfaces",
    titulo: "Interfaces",
    unidad: "UT6 · POO avanzada",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u05coleccionesestructuras: {
    slug: "colecciones-estructuras",
    titulo: "Colecciones y estructuras",
    unidad: "UT6 · POO avanzada",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u06concurrenciamultihilo: {
    slug: "concurrencia",
    titulo: "Concurrencia y multihilo",
    unidad: "UT6 · POO avanzada",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u07repaso: {
    slug: "repaso-poo-avanzada",
    titulo: "Repaso de POO avanzada",
    unidad: "UT6 · POO avanzada",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u01jdbc: {
    slug: "jdbc",
    titulo: "JDBC",
    unidad: "UT7 · Persistencia y API",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u02basesdatos: {
    slug: "bases-de-datos",
    titulo: "Bases de datos",
    unidad: "UT7 · Persistencia y API",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u03pooavanzado: {
    slug: "poo-avanzado-persistencia",
    titulo: "POO avanzado y persistencia",
    unidad: "UT7 · Persistencia y API",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u04bdoo: {
    slug: "bdoo",
    titulo: "Bases de datos orientadas a objetos",
    unidad: "UT7 · Persistencia y API",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u05repaso_ut7: {
    slug: "repaso-persistencia",
    titulo: "Repaso de persistencia",
    unidad: "UT7 · Persistencia y API",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u01spring: {
    slug: "spring",
    titulo: "Spring",
    unidad: "UT8 · Frameworks",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u02repaso_ut8: {
    slug: "repaso-spring",
    titulo: "Repaso de Spring",
    unidad: "UT8 · Frameworks",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u01lambda: {
    slug: "lambdas",
    titulo: "Lambdas",
    unidad: "UT9 · Programación funcional",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u02streams: {
    slug: "streams",
    titulo: "Streams",
    unidad: "UT9 · Programación funcional",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u03optional: {
    slug: "optional",
    titulo: "Optional",
    unidad: "UT9 · Programación funcional",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u04principios: {
    slug: "principios-funcionales",
    titulo: "Principios funcionales",
    unidad: "UT9 · Programación funcional",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
  u05repaso_ut9: {
    slug: "repaso-funcional",
    titulo: "Repaso de programación funcional",
    unidad: "UT9 · Programación funcional",
    evaluacion: "EV3",
    nivel: "Avanzado",
  },
};

function metaKeyForDir(dirName, parentUt) {
  if (dirName === "teoria" && parentUt?.startsWith("ut3_")) {
    return "ut3_stringsyenvolventes";
  }
  if (dirName.startsWith("u05repaso")) {
    if (parentUt?.includes("ut5")) return "u05repaso_ut5";
    if (parentUt?.includes("ut7")) return "u05repaso_ut7";
    if (parentUt?.includes("ut9") || parentUt === "pf") return "u05repaso_ut9";
    return "u05repaso";
  }
  if (dirName === "u04repaso") return "u04repaso";
  if (dirName === "u07repaso") return "u07repaso";
  if (dirName === "u02repaso" && parentUt?.includes("ut8")) return "u02repaso_ut8";
  return dirName;
}

function stripHtml(s) {
  return s
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<\/?(p|ul|ol|li|b|i|em|strong|code|pre|a|span)[^>]*>/gi, "")
    .replace(/\{@code\s+([^}]+)\}/g, "$1")
    .replace(/\{@link\s+[^}]+\}/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseJavaFile(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const base = path.basename(filePath);
  const classMatch = raw.match(/public\s+class\s+(\w+)/);
  const className = classMatch?.[1] ?? base.replace(/\.java$/, "");

  let javadoc = "";
  const jd = raw.match(/\/\*\*([\s\S]*?)\*\//);
  if (jd) {
    javadoc = jd[1]
      .split("\n")
      .map((line) => line.replace(/^\s*\*\s?/, ""))
      .filter((line) => !/^\s*@/.test(line))
      .join("\n");
  }

  // Plantilla nueva (texto plano) y legacy (HTML <p>/<b>/<ul>).
  const objetivoMatch = javadoc.match(/OBJETIVO:\s*([\s\S]*?)(?=\n\s*\n|\n\s*-\s|\n\s*CONTENIDO:|\n\s*SOLUCIÓN:|$)/i)
    || javadoc.match(/OBJETIVO:?\s*<\/?b>?\s*:?\s*([\s\S]*?)(?:<\/p>|<br|$)/i)
    || javadoc.match(/<p><b>OBJETIVO:<\/b>\s*([\s\S]*?)<\/p>/i)
    || javadoc.match(/OBJETIVO:<\/b>\s*([\s\S]*?)(?:<\/p>|<ul)/i);

  let objetivo = "";
  if (objetivoMatch) {
    objetivo = stripHtml(objetivoMatch[1]);
  } else {
    const firstP = javadoc.match(/<p>([\s\S]*?)<\/p>/i);
    if (firstP) objetivo = stripHtml(firstP[1]);
  }

  const paragraphs = [];
  if (objetivo) paragraphs.push(objetivo);

  let rest = javadoc.replace(/^[\s\S]*?OBJETIVO:\s*[\s\S]*?(?=\n\s*\n|\n\s*-\s|\n\s*CONTENIDO:)/i, "\n");
  rest = rest.replace(/OBJETIVO[\s\S]*?(?:<\/p>|<ul)/i, "<ul");

  for (const m of rest.matchAll(/^\s*-\s+(.+)$/gm)) {
    const t = stripHtml(m[1]);
    if (t && t.length > 8) paragraphs.push(t);
  }
  for (const m of rest.matchAll(/<li>([\s\S]*?)<\/li>/gi)) {
    const t = stripHtml(m[1]);
    if (t && t.length > 8) paragraphs.push(t);
  }
  for (const m of rest.matchAll(/<p>([\s\S]*?)<\/p>/gi)) {
    const t = stripHtml(m[1]);
    if (t && t.length > 20 && !/^OBJETIVO/i.test(t)) paragraphs.push(t);
  }
  // Párrafos planos separados por línea en blanco (tras OBJETIVO / listas).
  const plainBody = stripHtml(
    rest
      .replace(/^\s*-\s+.+$/gm, "")
      .replace(/<\/?(ul|li|p|br)[^>]*>/gi, "\n"),
  );
  for (const chunk of plainBody.split(/\n\s*\n/)) {
    const t = chunk.replace(/\s+/g, " ").trim();
    if (t.length > 20 && !/^OBJETIVO/i.test(t) && !/^SOLUCIÓN/i.test(t)) {
      paragraphs.push(t);
    }
  }
  if (paragraphs.length === 0 && javadoc) {
    const plain = stripHtml(javadoc);
    if (plain.length > 20) paragraphs.push(plain.slice(0, 600));
  }

  // Código sin package ni JavaDoc de cabecera
  let code = raw
    .replace(/^package\s+[^;]+;\s*/m, "")
    .replace(/^\/\*\*[\s\S]*?\*\/\s*/m, "")
    .trim();

  return { archivo: base, className, paragraphs: unique(paragraphs), code };
}

function unique(arr) {
  const seen = new Set();
  return arr.filter((x) => {
    const k = x.slice(0, 80);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

function esc(s) {
  return s
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");
}

function findTeoriaDirs(root) {
  const out = [];
  function walk(dir) {
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      if (!e.isDirectory()) continue;
      const full = path.join(dir, e.name);
      if (e.name === "teoria") {
        const entriesTeoria = fs.readdirSync(full, { withFileTypes: true });
        const javas = entriesTeoria.filter((f) => f.isFile() && f.name.endsWith(".java"));
        const u0nDirs = entriesTeoria.filter(
          (f) => f.isDirectory() && /^U\d+_/.test(f.name),
        );
        if (javas.length > 0 || u0nDirs.length > 0) out.push(full);
      } else {
        walk(full);
      }
    }
  }
  walk(root);
  return out.sort();
}

function resolveMeta(teoriaDir) {
  const parts = teoriaDir.split(path.sep);
  const idx = parts.lastIndexOf("teoria");
  const parent = parts[idx - 1];
  const grand = parts[idx - 2];
  let key = metaKeyForDir(parent === "teoria" ? grand : parent, grand);
  // When teoria is directly under ut3_...
  if (parent?.startsWith("ut3_")) key = "ut3_stringsyenvolventes";
  // u05repaso under different UTs
  if (parent === "u05repaso") {
    if (grand?.includes("ut5")) key = "u05repaso_ut5";
    else if (grand?.includes("ut7")) key = "u05repaso_ut7";
    else if (grand === "pf" || grand?.includes("ut9")) key = "u05repaso_ut9";
    else key = "u05repaso";
  }
  if (parent === "u02repaso" && grand?.includes("ut8")) key = "u02repaso_ut8";

  const meta = META[key];
  if (!meta) {
    console.warn("Sin META para", teoriaDir, "key=", key);
    return null;
  }
  return { ...meta, key, subtemaDir: path.dirname(teoriaDir) };
}

function collectEjercicios(subtemaDir) {
  const candidatos = [
    path.join(subtemaDir, "ejercicios", "pendientes"),
    path.join(subtemaDir, "ejercicios", "resueltos"),
  ];
  // También flat pendientes/resueltos naming
  const pendientesDir = candidatos[0];
  const resueltosDir = candidatos[1];
  if (!fs.existsSync(pendientesDir)) return [];

  const pendientes = fs
    .readdirSync(pendientesDir)
    .filter((f) => f.endsWith(".java"))
    .sort();

  const exercises = [];
  for (const p of pendientes) {
    if (exercises.length >= MAX_EJERCICIOS) break;
    const pendientePath = path.join(pendientesDir, p);
    const bodyP = fs.readFileSync(pendientePath, "utf8");
    const jd = bodyP.match(/\/\*\*([\s\S]*?)\*\//);
    let enunciado = "";
    if (jd) {
      enunciado = stripHtml(
        jd[1]
          .split("\n")
          .map((l) => l.replace(/^\s*\*\s?/, ""))
          .filter((l) => !/^\s*@/.test(l))
          .join("\n"),
      ).slice(0, 500);
    }
    if (!enunciado || enunciado.length < 15) {
      enunciado = `Completa ${p.replace(/_Pendiente|_SIN_RESOLVER|\.java/g, "")} según el enunciado del material.`;
    }

    let solucionName = p
      .replace("_Pendiente", "_Resuelto")
      .replace("_SIN_RESOLVER", "_RESUELTO");
    let solucionPath = path.join(resueltosDir, solucionName);
    if (!fs.existsSync(solucionPath) && fs.existsSync(resueltosDir)) {
      const alt = fs.readdirSync(resueltosDir).find((f) =>
        f.replace(/_Resuelto|_RESUELTO/g, "") ===
        p.replace(/_Pendiente|_SIN_RESOLVER/g, "").replace(".java", "") + ".java"
          || f.includes(p.replace(/_Pendiente\.java|_SIN_RESOLVER\.java/, "")),
      );
      if (alt) solucionPath = path.join(resueltosDir, alt);
    }
    let solucion = "// Solución en material/java (pareja resuelto).";
    if (fs.existsSync(solucionPath)) {
      solucion = fs
        .readFileSync(solucionPath, "utf8")
        .replace(/^package\s+[^;]+;\s*/m, "")
        .replace(/^\/\*\*[\s\S]*?\*\/\s*/m, "")
        .trim();
    }

    const titulo = tituloTemarioDesdeNombre(p);

    exercises.push({
      titulo,
      dificultad: "Medio",
      enunciado,
      solucion,
    });
  }
  return exercises;
}

/** Orden: modelos primero, Main/Demo al final. */
function sortTeoriaJavaNames(names) {
  return names.slice().sort((a, b) => {
    const rank = (n) =>
      /^(Main|Demo)/i.test(n) ? 2 : /^U\d+_/.test(n) ? 1 : 0;
    const d = rank(a) - rank(b);
    return d !== 0 ? d : a.localeCompare(b);
  });
}

function pushParsedBlocks(bloques, seenText, filePath, h3Texto) {
  const parsed = parseJavaFile(filePath);
  if (h3Texto) {
    bloques.push({ kind: "h3", texto: h3Texto });
  }
  for (const p of parsed.paragraphs.slice(0, 4)) {
    const key = p.slice(0, 60);
    if (seenText.has(key)) continue;
    seenText.add(key);
    bloques.push({ kind: "p", texto: p });
  }
  if (parsed.code && parsed.code.length > 20) {
    bloques.push({
      kind: "code",
      archivo: parsed.archivo,
      codigo: parsed.code,
    });
  }
}

function blocksForTheme(teoriaDir, subtemaDir) {
  const entries = fs.readdirSync(teoriaDir, { withFileTypes: true });
  const flatJava = entries
    .filter((e) => e.isFile() && e.name.endsWith(".java"))
    .map((e) => e.name)
    .sort();
  const u0nDirs = entries
    .filter((e) => e.isDirectory() && /^U\d+_/.test(e.name))
    .map((e) => e.name)
    .sort();

  const bloques = [];
  const seenText = new Set();

  // Entradas ordenadas: mezcla flat + dirs por nombre U0N / archivo
  const units = [
    ...flatJava.map((n) => ({ kind: "file", name: n })),
    ...u0nDirs.map((n) => ({ kind: "dir", name: n })),
  ].sort((a, b) => a.name.localeCompare(b.name));

  for (const unit of units) {
    if (unit.kind === "file") {
      pushParsedBlocks(
        bloques,
        seenText,
        path.join(teoriaDir, unit.name),
        tituloTemarioDesdeNombre(unit.name),
      );
      continue;
    }
    const dirPath = path.join(teoriaDir, unit.name);
    const javaFiles = sortTeoriaJavaNames(
      fs.readdirSync(dirPath).filter((f) => f.endsWith(".java")),
    );
    if (javaFiles.length === 0) continue;
    bloques.push({ kind: "h3", texto: tituloTemarioDesdeNombre(unit.name) });
    // Párrafos del primer archivo con JavaDoc (suele ser Main o el modelo principal)
    const docSource =
      javaFiles.find((f) => /^Main|^Demo/i.test(f)) || javaFiles[0];
    const parsedDoc = parseJavaFile(path.join(dirPath, docSource));
    for (const p of parsedDoc.paragraphs.slice(0, 4)) {
      const key = p.slice(0, 60);
      if (seenText.has(key)) continue;
      seenText.add(key);
      bloques.push({ kind: "p", texto: p });
    }
    for (const jf of javaFiles) {
      const parsed = parseJavaFile(path.join(dirPath, jf));
      if (parsed.code && parsed.code.length > 20) {
        bloques.push({
          kind: "code",
          archivo: `${unit.name}/${parsed.archivo}`,
          codigo: parsed.code,
        });
      }
    }
  }

  for (const ej of collectEjercicios(subtemaDir)) {
    bloques.push({
      kind: "ejercicio",
      titulo: ej.titulo,
      dificultad: ej.dificultad,
      enunciado: ej.enunciado,
      solucion: ej.solucion,
    });
  }

  return bloques;
}

function estimateMinutes(bloques) {
  const chars = bloques.reduce((n, b) => {
    if (b.kind === "p" || b.kind === "nota") return n + (b.texto?.length ?? 0);
    if (b.kind === "code") return n + Math.min(b.codigo?.length ?? 0, 400);
    if (b.kind === "ejercicio") return n + 200;
    return n + 20;
  }, 0);
  return Math.max(8, Math.min(45, Math.round(chars / 280)));
}

function emitTema(meta, orden, bloques) {
  const resumen =
    bloques.find((b) => b.kind === "p")?.texto?.slice(0, 160) ||
    `Apuntes de ${meta.titulo} (${meta.evaluacion}).`;

  const lines = [];
  lines.push("    {");
  lines.push(`      evaluacion: "${meta.evaluacion}",`);
  lines.push(`      unidad: "${meta.unidad}",`);
  lines.push(`      nivel: "${meta.nivel}",`);
  lines.push(`      slug: "${meta.slug}",`);
  lines.push(`      orden: ${orden},`);
  lines.push(`      titulo: ${JSON.stringify(meta.titulo)},`);
  lines.push(`      resumen: ${JSON.stringify(resumen)},`);
  lines.push(`      lecturaMin: ${estimateMinutes(bloques)},`);
  lines.push("      bloques: [");

  for (const b of bloques) {
    if (b.kind === "p") {
      lines.push("        {");
      lines.push('          kind: "p",');
      lines.push(`          texto: ${JSON.stringify(b.texto)},`);
      lines.push("        },");
    } else if (b.kind === "h3") {
      lines.push("        {");
      lines.push('          kind: "h3",');
      lines.push(`          texto: ${JSON.stringify(b.texto)},`);
      lines.push("        },");
    } else if (b.kind === "code") {
      lines.push("        {");
      lines.push('          kind: "code",');
      lines.push(`          archivo: ${JSON.stringify(b.archivo)},`);
      lines.push(`          codigo: \`${esc(b.codigo)}\`,`);
      lines.push("        },");
    } else if (b.kind === "ejercicio") {
      lines.push("        {");
      lines.push('          kind: "ejercicio",');
      lines.push(`          titulo: ${JSON.stringify(b.titulo)},`);
      lines.push(`          dificultad: "${b.dificultad}",`);
      lines.push(`          enunciado: ${JSON.stringify(b.enunciado)},`);
      lines.push(`          solucion: \`${esc(b.solucion)}\`,`);
      lines.push("        },");
    }
  }

  lines.push("      ],");
  lines.push("    },");
  return lines.join("\n");
}

function main() {
  if (!fs.existsSync(JAVA_SRC)) {
    console.error("No existe", JAVA_SRC);
    process.exit(1);
  }

  const teoriaDirs = findTeoriaDirs(JAVA_SRC);
  const themes = [];
  const seenSlugs = new Set();

  for (const dir of teoriaDirs) {
    const resolved = resolveMeta(dir);
    if (!resolved) continue;
    if (seenSlugs.has(resolved.slug)) {
      console.warn("Slug duplicado, se omite", resolved.slug, dir);
      continue;
    }
    const bloques = blocksForTheme(dir, resolved.subtemaDir);
    // Evitar thin content vacío
    const useful = bloques.filter((b) => b.kind === "p" || b.kind === "code" || b.kind === "ejercicio");
    if (useful.length === 0) {
      console.warn("Sin contenido útil:", resolved.slug);
      continue;
    }
    seenSlugs.add(resolved.slug);
    themes.push({ meta: resolved, bloques });
  }

  // Orden pedagógico: META order as listed
  const orderKeys = Object.keys(META);
  themes.sort((a, b) => {
    const ia = orderKeys.indexOf(a.meta.key);
    const ib = orderKeys.indexOf(b.meta.key);
    return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib);
  });

  const temaBlocks = themes
    .map((t, i) => emitTema(t.meta, i + 1, t.bloques))
    .join("\n");

  const file = `import { JAVA_EVALUACIONES } from "../javaEvaluaciones";
import type { TeoriaTemario } from "../types";

/**
 * Generado desde material/java (teoria) con
 * frontend/scripts/material-to-teoria-java.mjs. Corrige el .java fuente y regenera.
 */
export const temarioJava: TeoriaTemario = {
  slug: "java",
  titulo: "Java",
  descripcion:
    "Módulo Programación (código LOE 0485). EV1–EV3 y RA1–RA9: fundamentos, control de flujo, colecciones, POO, persistencia y programación funcional. Alineado con material/java.",
  evaluaciones: JAVA_EVALUACIONES,
  alcanceTitulo: "Temario de Java (LOE 0485)",
  alcanceLead:
    "Módulo Programación (LOE 0485), en tres evaluaciones (EV1–EV3) y resultados de aprendizaje RA1–RA9. Abajo, un resumen de cada bloque y cuánto material hay publicado.",
  temas: [
${temaBlocks}
  ],
};
`;

  fs.writeFileSync(OUT, file, "utf8");
  console.log(`OK ${OUT}`);
  console.log(`Temas: ${themes.length}`);
  for (const t of themes) {
    console.log(`  ${t.meta.evaluacion} ${t.meta.slug} (${t.bloques.length} bloques)`);
  }
}

main();
