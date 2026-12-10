export type MonacoLang = "java" | "cpp" | "python";

/**
 * Idioma Monaco + MIME según nombre de fichero o slug de asignatura.
 *
 * @author Agu1406
 * @since 09/12/2026
 * @version 1.0.0
 */
export function monacoLangFromNombre(nombre: string): MonacoLang {
  const lower = nombre.toLowerCase();
  if (lower.endsWith(".py")) return "python";
  if (
    lower.endsWith(".cpp") ||
    lower.endsWith(".cc") ||
    lower.endsWith(".cxx") ||
    lower.endsWith(".h") ||
    lower.endsWith(".hpp")
  ) {
    return "cpp";
  }
  return "java";
}

export function monacoLangFromAsignatura(slug: string): MonacoLang {
  if (slug === "cpp") return "cpp";
  if (slug === "python") return "python";
  return "java";
}

export function mimeFromLang(lang: MonacoLang): string {
  if (lang === "python") return "text/x-python;charset=utf-8";
  if (lang === "cpp") return "text/x-c++src;charset=utf-8";
  return "text/x-java;charset=utf-8";
}

export function extensionLabel(lang: MonacoLang): string {
  if (lang === "python") return ".py";
  if (lang === "cpp") return ".cpp";
  return ".java";
}
