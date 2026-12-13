import { loader } from "@monaco-editor/react";

let listo: Promise<void> | null = null;

/**
 * Configura Monaco desde npm solo en el navegador (evita window en SSR / CDN bloqueado por CSP).
 *
 * @author Agu1406
 * @since 12/12/2026
 * @version 1.0.1
 */
export function ensureMonacoLoader(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  if (!listo) {
    listo = import("monaco-editor").then((monaco) => {
      loader.config({ monaco });
    });
  }
  return listo;
}
