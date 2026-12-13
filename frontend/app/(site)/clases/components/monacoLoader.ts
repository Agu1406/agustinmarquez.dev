import { loader } from "@monaco-editor/react";

let listo: Promise<void> | null = null;

/**
 * Configura Monaco desde /monaco/vs (mismo origen; sync-monaco-vs.mjs).
 * Evita CDN (CSP) e import de workers rotos con Turbopack.
 *
 * @author Agu1406
 * @since 12/12/2026
 * @version 1.0.2
 */
export function ensureMonacoLoader(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Monaco solo en el navegador"));
  }
  if (!listo) {
    loader.config({ paths: { vs: "/monaco/vs" } });
    listo = loader
      .init()
      .then(() => undefined)
      .catch((err: unknown) => {
        listo = null;
        throw err;
      });
  }
  return listo;
}
