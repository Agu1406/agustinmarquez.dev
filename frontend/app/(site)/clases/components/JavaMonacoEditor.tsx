"use client";

import Editor from "@monaco-editor/react";
import { useCallback, useState } from "react";

const ESQUELETO_JAVA = `import java.util.Scanner;

/**
 * Practica en el editor (MVP). Completa el TODO y descarga el .java
 * para probarlo en tu IDE o en clase.
 *
 * @see <a href="https://agustinmarquez.dev">https://agustinmarquez.dev</a>
 */
public class Main {
    public static void main(String[] args) {
        Scanner teclado = new Scanner(System.in);
        int numero;

        System.out.print("Escribe un numero entero: ");
        numero = teclado.nextInt();

        // TODO: muestra el doble de numero
    }
}
`;

const NOMBRE_ARCHIVO = "Main.java";

/**
 * Editor Monaco (solo resaltado Java). Sin javac, format ni refactor.
 */
export function JavaMonacoEditor() {
  const [codigo, setCodigo] = useState(ESQUELETO_JAVA);
  const [estadoCopia, setEstadoCopia] = useState<"idle" | "ok" | "error">(
    "idle",
  );

  const copiar = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(codigo);
      setEstadoCopia("ok");
      window.setTimeout(() => setEstadoCopia("idle"), 2000);
    } catch {
      setEstadoCopia("error");
      window.setTimeout(() => setEstadoCopia("idle"), 2000);
    }
  }, [codigo]);

  const descargar = useCallback(() => {
    const blob = new Blob([codigo], { type: "text/x-java;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = NOMBRE_ARCHIVO;
    a.click();
    URL.revokeObjectURL(url);
  }, [codigo]);

  return (
    <div>
      <div className="s-cta-row">
        <button type="button" className="s-btn" onClick={copiar}>
          Copiar código
        </button>
        <button type="button" className="s-btn-secondary" onClick={descargar}>
          Descargar {NOMBRE_ARCHIVO}
        </button>
      </div>
      {estadoCopia === "ok" && (
        <p className="s-muted mt-3 text-sm" role="status">
          Copiado al portapapeles.
        </p>
      )}
      {estadoCopia === "error" && (
        <p className="mt-3 text-sm" role="status" style={{ color: "var(--s-ko)" }}>
          No se pudo copiar. Selecciona el texto a mano o usa Descargar.
        </p>
      )}

      <div
        className="s-line mt-6 overflow-hidden border"
        style={{ borderRadius: 4, minHeight: "28rem" }}
      >
        <Editor
          height="28rem"
          defaultLanguage="java"
          language="java"
          theme="vs-dark"
          value={codigo}
          onChange={(value) => setCodigo(value ?? "")}
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            tabSize: 4,
            automaticLayout: true,
            padding: { top: 12 },
          }}
          loading={
            <p className="s-muted p-4 text-sm">Cargando editor…</p>
          }
        />
      </div>
    </div>
  );
}
