import type { Pregunta } from "./types";

/**
 * Extrae un fragmento de código del enunciado si lo hay (backticks o frase tipo código).
 * No inventa campos en el banco: solo reutiliza el texto de la pregunta.
 */
export function snippetDesdeEnunciado(enunciado: string): string {
  const fences = [...enunciado.matchAll(/```[\w]*\n?([\s\S]*?)```/g)].map(
    (m) => m[1].trim(),
  );
  if (fences.length > 0) return fences.join("\n\n");

  const ticks = [...enunciado.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  if (ticks.length > 0) return ticks.join("\n");

  const sinPregunta = enunciado.replace(/[¿?].*$/u, "").trim();
  if (
    sinPregunta.length > 0 &&
    sinPregunta.length < 220 &&
    /[{};]|::|<<|=>|\bdef\b|\bclass\b|\bint\b|\bvoid\b|\bstring\b|\bcout\b|\bprint\b/i.test(
      sinPregunta,
    )
  ) {
    return sinPregunta;
  }

  return enunciado.trim();
}

export function enunciadoSinSnippet(
  enunciado: string,
  snippet: string,
): string {
  if (!snippet || snippet === enunciado.trim()) return enunciado;
  let resto = enunciado;
  for (const tick of enunciado.matchAll(/`([^`]+)`/g)) {
    if (snippet.includes(tick[1])) {
      resto = resto.replace(tick[0], "").trim();
    }
  }
  resto = resto.replace(/```[\w]*\n?[\s\S]*?```/g, "").trim();
  if (snippet !== enunciado.trim() && resto.startsWith(snippet)) {
    resto = resto.slice(snippet.length).trim();
  }
  return resto.replace(/\s{2,}/g, " ").trim() || enunciado;
}

export type PanelPregunta =
  | { kind: "code"; codigo: string; titulo: string }
  | { kind: "texto"; texto: string; titulo: string };

export function panelDePregunta(pregunta: Pregunta): PanelPregunta {
  if (pregunta.tipo === "practica") {
    const codigo = snippetDesdeEnunciado(pregunta.enunciado);
    const titulo = enunciadoSinSnippet(pregunta.enunciado, codigo);
    return { kind: "code", codigo, titulo };
  }
  return {
    kind: "texto",
    texto: pregunta.enunciado,
    titulo: pregunta.tema,
  };
}
