import type { Pregunta } from "./types";

const ANCHO_JAVADOC = 72;

/**
 * Extrae bloques fenced (```). Sin heurística sobre el texto de la pregunta.
 */
export function snippetDesdeEnunciado(enunciado: string): string {
  const fences = [...enunciado.matchAll(/```[\w]*\n?([\s\S]*?)```/g)].map(
    (m) => m[1].replace(/^\n/, "").replace(/\n$/, "").trimEnd(),
  );
  return fences.join("\n\n").trim();
}

export function enunciadoSinSnippet(
  enunciado: string,
  snippet: string,
): string {
  const resto = enunciado.replace(/```[\w]*\n?[\s\S]*?```/g, "").trim();
  return resto.replace(/\s{2,}/g, " ").trim() || (snippet ? "" : enunciado);
}

function envolverJavaDoc(texto: string, ancho: number): string[] {
  const lineas: string[] = [];
  for (const parrafo of texto.split(/\n+/)) {
    const palabras = parrafo.trim().split(/\s+/).filter(Boolean);
    if (palabras.length === 0) continue;
    let actual = "";
    for (const palabra of palabras) {
      const candidato = actual ? `${actual} ${palabra}` : palabra;
      if (candidato.length <= ancho) {
        actual = candidato;
      } else {
        if (actual) lineas.push(actual);
        actual = palabra;
      }
    }
    if (actual) lineas.push(actual);
  }
  return lineas;
}

/**
 * Fuente única para CodigoVista: JavaDoc (tema + enunciado) y, si hay, el snippet.
 */
export function fuenteJavaDocPregunta(pregunta: Pregunta): string {
  const snippet = snippetDesdeEnunciado(pregunta.enunciado);
  const titulo = enunciadoSinSnippet(pregunta.enunciado, snippet);
  const tipo = pregunta.tipo === "teoria" ? "Teoría" : "Práctica";
  const cabecera = `${pregunta.tema} · ${tipo}`;
  const cuerpo = envolverJavaDoc(
    [cabecera, titulo].filter(Boolean).join("\n"),
    ANCHO_JAVADOC,
  );
  const javadoc = ["/**", ...cuerpo.map((l) => ` * ${l}`), " */"].join("\n");
  if (snippet) return `${javadoc}\n${snippet}\n`;
  return `${javadoc}\n`;
}

export type PanelPregunta = {
  kind: "code";
  codigo: string;
  titulo: string;
};

export function panelDePregunta(pregunta: Pregunta): PanelPregunta {
  const snippet = snippetDesdeEnunciado(pregunta.enunciado);
  return {
    kind: "code",
    codigo: fuenteJavaDocPregunta(pregunta),
    titulo: enunciadoSinSnippet(pregunta.enunciado, snippet) || pregunta.tema,
  };
}
