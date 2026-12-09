"use client";

import Editor, { type OnMount } from "@monaco-editor/react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  acotarFontSize,
  guardarFontSize,
  leerFontSize,
  lineHeightFor,
  MONACO_FONT_BASE,
  MONACO_FONT_MAX,
  MONACO_FONT_MIN,
  MONACO_FONT_STEP,
} from "./monacoFontSize";
import {
  extensionLabel,
  mimeFromLang,
  monacoLangFromAsignatura,
  type MonacoLang,
} from "./monacoLang";

type MonacoStandalone = Parameters<OnMount>[0];

const ESQUELETOS: Record<
  MonacoLang,
  { nombre: string; codigo: string }
> = {
  java: {
    nombre: "Main.java",
    codigo: `import java.util.Scanner;

/**
 * Practica en el editor. Completa el TODO y descarga el .java
 * para probarlo en tu IDE o en clase.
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
`,
  },
  cpp: {
    nombre: "main.cpp",
    codigo: `#include <iostream>
using namespace std;

/*
Practica en el editor. Completa el TODO y descarga el .cpp
para compilarlo con g++ en tu entorno o en clase.
*/
int main()
{
    int numero;
    cout << "Escribe un numero entero: ";
    cin >> numero;

    // TODO: muestra el doble de numero
    return 0;
}
`,
  },
  python: {
    nombre: "main.py",
    codigo: `"""
Practica en el editor. Completa el TODO y descarga el .py
para ejecutarlo en tu entorno o en clase.
"""


def main():
    numero = int(input("Escribe un numero entero: "))
    # TODO: muestra el doble de numero


if __name__ == "__main__":
    main()
`,
  },
};

type Props = { asignaturaSlug: string };

/**
 * Editor Monaco de práctica (resaltado; sin runtime).
 */
export function PracticaMonacoEditor({ asignaturaSlug }: Props) {
  const language = monacoLangFromAsignatura(asignaturaSlug);
  const esqueleto = ESQUELETOS[language];
  const [codigo, setCodigo] = useState(esqueleto.codigo);
  const [estadoCopia, setEstadoCopia] = useState<"idle" | "ok" | "error">(
    "idle",
  );
  const [fontSize, setFontSize] = useState(MONACO_FONT_BASE);
  const lineHeight = lineHeightFor(fontSize);
  const editorRef = useRef<MonacoStandalone | null>(null);
  const langVisto = useRef(language);

  if (langVisto.current !== language) {
    langVisto.current = language;
    setCodigo(ESQUELETOS[language].codigo);
  }

  useEffect(() => {
    setFontSize(leerFontSize());
  }, []);

  const onMount: OnMount = useCallback((editor) => {
    editorRef.current = editor;
    return () => {
      editorRef.current = null;
    };
  }, []);

  const cambiarFontSize = useCallback((delta: number) => {
    setFontSize((prev) => {
      const next = acotarFontSize(prev + delta);
      guardarFontSize(next);
      editorRef.current?.updateOptions({
        fontSize: next,
        lineHeight: lineHeightFor(next),
      });
      return next;
    });
  }, []);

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
    const blob = new Blob([codigo], { type: mimeFromLang(language) });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = ESQUELETOS[language].nombre;
    a.click();
    URL.revokeObjectURL(url);
  }, [codigo, language]);

  const archivo = ESQUELETOS[language].nombre;

  return (
    <div>
      <div className="s-cta-row">
        <button
          type="button"
          className="s-btn-secondary"
          onClick={() => cambiarFontSize(-MONACO_FONT_STEP)}
          disabled={fontSize <= MONACO_FONT_MIN}
          aria-label="Reducir tamaño del código"
        >
          −
        </button>
        <button
          type="button"
          className="s-btn-secondary"
          onClick={() => cambiarFontSize(MONACO_FONT_STEP)}
          disabled={fontSize >= MONACO_FONT_MAX}
          aria-label="Aumentar tamaño del código"
        >
          +
        </button>
        <button type="button" className="s-btn" onClick={copiar}>
          Copiar código
        </button>
        <button type="button" className="s-btn-secondary" onClick={descargar}>
          Descargar {archivo}
        </button>
      </div>
      {estadoCopia === "ok" && (
        <p className="s-muted mt-3 text-sm" role="status">
          Copiado al portapapeles.
        </p>
      )}
      {estadoCopia === "error" && (
        <p
          className="mt-3 text-sm"
          role="status"
          style={{ color: "var(--s-ko)" }}
        >
          No se pudo copiar. Selecciona el texto a mano o usa Descargar.
        </p>
      )}

      <div
        className="s-line mt-6 overflow-hidden border"
        style={{ borderRadius: 4, minHeight: "28rem" }}
      >
        <Editor
          height="28rem"
          defaultLanguage={language}
          language={language}
          theme="vs-dark"
          value={codigo}
          onMount={onMount}
          onChange={(value) => setCodigo(value ?? "")}
          options={{
            fontSize,
            lineHeight,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: "on",
            tabSize: 4,
            automaticLayout: true,
            padding: { top: 12 },
          }}
          loading={<p className="s-muted p-4 text-sm">Cargando editor…</p>}
        />
      </div>
      <p className="s-muted mt-2 text-sm">
        Extensión: {extensionLabel(language)}
      </p>
    </div>
  );
}
