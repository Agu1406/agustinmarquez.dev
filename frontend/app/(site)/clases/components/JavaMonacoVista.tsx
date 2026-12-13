"use client";

import Editor, { type OnMount } from "@monaco-editor/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  mimeFromLang,
  monacoLangFromNombre,
  type MonacoLang,
} from "./monacoLang";
import { ensureMonacoLoader } from "./monacoLoader";

type MonacoStandalone = Parameters<OnMount>[0];

type Alternativa = {
  nombre: string;
  codigo: string;
  /** Texto del botón cuando se muestra la base (p. ej. «Solución»). */
  etiqueta: string;
};

type Props = {
  nombre: string;
  codigo: string;
  /** Por defecto solo lectura. */
  readOnly?: boolean;
  /** Segunda fuente (resuelto); toggle en la barra. */
  alternativa?: Alternativa;
  /** Si no se pasa, se deduce del nombre del fichero. */
  language?: MonacoLang;
};

const PAD_Y = 24;
const MIN_HEIGHT_PX = 128;

function estimarAltura(fuente: string, lineHeight: number): number {
  const lineas = Math.max(fuente.split("\n").length, 4);
  const contenido = lineas * lineHeight + PAD_Y;
  const maxVh =
    typeof window !== "undefined" ? window.innerHeight * 0.9 : 900;
  return Math.min(Math.max(contenido, MIN_HEIGHT_PX), maxVh);
}

function acotarAltura(px: number): number {
  const maxVh =
    typeof window !== "undefined" ? window.innerHeight * 0.9 : 900;
  return Math.min(Math.max(px, MIN_HEIGHT_PX), maxVh);
}

function IconoCopiar() {
  return (
    <svg
      className="s-monaco-vista-icon"
      width={14}
      height={14}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      focusable={false}
    >
      <rect
        x="5.5"
        y="5.5"
        width="8"
        height="8"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <path
        d="M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2"
        stroke="currentColor"
        strokeWidth="1.25"
      />
    </svg>
  );
}

function IconoDescargar() {
  return (
    <svg
      className="s-monaco-vista-icon"
      width={14}
      height={14}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      focusable={false}
    >
      <path
        d="M8 2.5v8M8 10.5 5 7.5M8 10.5l3-3"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 13h10"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconoRestaurar() {
  return (
    <svg
      className="s-monaco-vista-icon"
      width={14}
      height={14}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      focusable={false}
    >
      <path
        d="M3.5 7.5A4.5 4.5 0 1 1 4 10.2"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M3.5 4.5v3h3"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Monaco incrustado (Java / C++ / Python). Barra inferior; fold; restaurar; zoom.
 * Con `alternativa`, un botón cicla pendiente ↔ solución con borradores separados.
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.0.2
 */
export function JavaMonacoVista({
  nombre,
  codigo,
  readOnly = true,
  alternativa,
  language: languageProp,
}: Props) {
  const language = languageProp ?? monacoLangFromNombre(nombre);
  const [vista, setVista] = useState<"base" | "alternativa">("base");
  const [borradorBase, setBorradorBase] = useState(codigo);
  const [borradorAlt, setBorradorAlt] = useState(alternativa?.codigo ?? "");
  const [fontSize, setFontSize] = useState(MONACO_FONT_BASE);
  const lineHeight = lineHeightFor(fontSize);
  const [alturaPx, setAlturaPx] = useState(() =>
    estimarAltura(codigo, lineHeightFor(MONACO_FONT_BASE)),
  );
  const [estadoCopia, setEstadoCopia] = useState<"idle" | "ok" | "error">(
    "idle",
  );
  const [codigoBaseVisto, setCodigoBaseVisto] = useState(codigo);
  const [codigoAltVisto, setCodigoAltVisto] = useState(alternativa?.codigo);
  const [enViewport, setEnViewport] = useState(false);
  const [monacoListo, setMonacoListo] = useState(false);
  const [monacoError, setMonacoError] = useState(false);
  const editorRef = useRef<MonacoStandalone | null>(null);
  const marcoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setFontSize(leerFontSize());
  }, []);

  useEffect(() => {
    const nodo = marcoRef.current;
    if (!nodo) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setEnViewport(true);
          io.disconnect();
        }
      },
      { root: null, rootMargin: "200px 0px", threshold: 0.01 },
    );
    io.observe(nodo);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!enViewport) return;
    let vivo = true;
    ensureMonacoLoader()
      .then(() => {
        if (vivo) {
          setMonacoListo(true);
          setMonacoError(false);
        }
      })
      .catch(() => {
        if (vivo) setMonacoError(true);
      });
    return () => {
      vivo = false;
    };
  }, [enViewport]);

  const codigoAlt = alternativa?.codigo;

  /* Sync borradores cuando cambian las fuentes (patrón props→state en render). */
  if (codigo !== codigoBaseVisto) {
    setCodigoBaseVisto(codigo);
    setBorradorBase(codigo);
    if (vista === "base") setAlturaPx(estimarAltura(codigo, lineHeight));
  }
  if (codigoAlt !== codigoAltVisto) {
    setCodigoAltVisto(codigoAlt);
    if (codigoAlt === undefined) {
      setVista("base");
      setBorradorAlt("");
    } else {
      setBorradorAlt(codigoAlt);
      if (vista === "alternativa") {
        setAlturaPx(estimarAltura(codigoAlt, lineHeight));
      }
    }
  }

  const fuenteActiva =
    vista === "alternativa" && alternativa
      ? alternativa.codigo
      : codigo;
  const nombreActivo =
    vista === "alternativa" && alternativa
      ? alternativa.nombre
      : nombre;
  const borradorActivo =
    vista === "alternativa" && alternativa ? borradorAlt : borradorBase;

  const texto = readOnly ? fuenteActiva : borradorActivo;
  const modificado = !readOnly && borradorActivo !== fuenteActiva;

  const alturaCss = useMemo(() => `${alturaPx}px`, [alturaPx]);

  const ajustarAltura = useCallback((px: number) => {
    setAlturaPx(acotarAltura(px + 4));
  }, []);

  const onMount: OnMount = useCallback(
    (editor) => {
      editorRef.current = editor;
      const plegarComentarios = () => {
        const action = editor.getAction("editor.foldAllBlockComments");
        void action?.run();
      };

      const syncAltura = () => {
        ajustarAltura(editor.getContentHeight());
      };

      plegarComentarios();
      window.setTimeout(() => {
        plegarComentarios();
        syncAltura();
      }, 120);

      const disp = editor.onDidContentSizeChange(() => {
        syncAltura();
      });

      return () => {
        disp.dispose();
        editorRef.current = null;
      };
    },
    [ajustarAltura],
  );

  const cambiarFontSize = useCallback(
    (delta: number) => {
      setFontSize((prev) => {
        const next = acotarFontSize(prev + delta);
        guardarFontSize(next);
        const lh = lineHeightFor(next);
        editorRef.current?.updateOptions({
          fontSize: next,
          lineHeight: lh,
        });
        const fuente =
          vista === "alternativa" && alternativa
            ? readOnly
              ? alternativa.codigo
              : borradorAlt
            : readOnly
              ? codigo
              : borradorBase;
        window.setTimeout(() => {
          const ed = editorRef.current;
          if (ed) {
            ajustarAltura(ed.getContentHeight());
          } else {
            setAlturaPx(estimarAltura(fuente, lh));
          }
        }, 0);
        return next;
      });
    },
    [
      alternativa,
      ajustarAltura,
      borradorAlt,
      borradorBase,
      codigo,
      readOnly,
      vista,
    ],
  );

  const copiar = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(texto);
      setEstadoCopia("ok");
      window.setTimeout(() => setEstadoCopia("idle"), 2000);
    } catch {
      setEstadoCopia("error");
      window.setTimeout(() => setEstadoCopia("idle"), 2000);
    }
  }, [texto]);

  const descargar = useCallback(() => {
    const langActivo = monacoLangFromNombre(nombreActivo);
    const blob = new Blob([texto], {
      type: mimeFromLang(langActivo),
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = nombreActivo;
    a.click();
    URL.revokeObjectURL(url);
  }, [texto, nombreActivo]);

  const restaurar = useCallback(() => {
    if (vista === "alternativa" && alternativa) {
      setBorradorAlt(alternativa.codigo);
      setAlturaPx(estimarAltura(alternativa.codigo, lineHeight));
      return;
    }
    setBorradorBase(codigo);
    setAlturaPx(estimarAltura(codigo, lineHeight));
  }, [vista, alternativa, codigo, lineHeight]);

  const alternarVista = useCallback(() => {
    if (!alternativa) return;
    setVista((prev) => {
      const next = prev === "base" ? "alternativa" : "base";
      const fuente =
        next === "alternativa" ? alternativa.codigo : codigo;
      const borrador =
        next === "alternativa" ? borradorAlt : borradorBase;
      setAlturaPx(estimarAltura(readOnly ? fuente : borrador, lineHeight));
      return next;
    });
  }, [alternativa, codigo, borradorAlt, borradorBase, readOnly, lineHeight]);

  const etiquetaToggle =
    vista === "alternativa" ? "Pendiente" : (alternativa?.etiqueta ?? "Solución");
  const mostrandoAlternativa = vista === "alternativa";

  return (
    <div className="s-monaco-vista">
      <div className="s-monaco-vista-chrome">
        <div className="s-monaco-vista-tabs">
          <span className="s-monaco-vista-tab" title={nombreActivo}>
            {nombreActivo}
          </span>
        </div>
        <div
          ref={marcoRef}
          className="s-monaco-vista-frame"
          style={{ minHeight: alturaCss }}
        >
          {monacoError ? (
            <pre
              className="s-code s-monaco-vista-fallback"
              style={{ minHeight: alturaCss, margin: 0 }}
            >
              <code>{texto}</code>
            </pre>
          ) : monacoListo && enViewport ? (
            <Editor
              height={alturaCss}
              defaultLanguage={language}
              language={language}
              theme="vs-dark"
              value={texto}
              onMount={onMount}
              onChange={
                readOnly
                  ? undefined
                  : (next) => {
                      const valor = next ?? "";
                      if (vista === "alternativa" && alternativa) {
                        setBorradorAlt(valor);
                      } else {
                        setBorradorBase(valor);
                      }
                    }
              }
              options={{
                readOnly,
                fontSize,
                lineHeight,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                wordWrap: "on",
                tabSize: 4,
                automaticLayout: true,
                padding: { top: 12, bottom: 12 },
                domReadOnly: readOnly,
                folding: true,
                showFoldingControls: "always",
              }}
              loading={
                <p className="s-monaco-vista-loading">Cargando editor…</p>
              }
            />
          ) : (
            <p className="s-monaco-vista-loading">Cargando editor…</p>
          )}
        </div>
        <div className="s-monaco-vista-bar" role="toolbar" aria-label="Acciones del código">
          <button
            type="button"
            className="s-monaco-vista-bar-btn"
            onClick={() => cambiarFontSize(-MONACO_FONT_STEP)}
            disabled={fontSize <= MONACO_FONT_MIN}
            aria-label="Reducir tamaño del código"
          >
            <span aria-hidden>−</span>
          </button>
          <button
            type="button"
            className="s-monaco-vista-bar-btn"
            onClick={() => cambiarFontSize(MONACO_FONT_STEP)}
            disabled={fontSize >= MONACO_FONT_MAX}
            aria-label="Aumentar tamaño del código"
          >
            <span aria-hidden>+</span>
          </button>
          <button
            type="button"
            className="s-monaco-vista-bar-btn"
            onClick={copiar}
            aria-label="Copiar"
          >
            <IconoCopiar />
            <span className="s-monaco-vista-bar-label">Copiar</span>
          </button>
          <button
            type="button"
            className="s-monaco-vista-bar-btn"
            onClick={descargar}
            aria-label="Descargar"
          >
            <IconoDescargar />
            <span className="s-monaco-vista-bar-label">Descargar</span>
          </button>
          {!readOnly ? (
            <button
              type="button"
              className="s-monaco-vista-bar-btn"
              onClick={restaurar}
              disabled={!modificado}
              aria-label="Restaurar"
            >
              <IconoRestaurar />
              <span className="s-monaco-vista-bar-label">Restaurar</span>
            </button>
          ) : null}
          {alternativa ? (
            <button
              type="button"
              className="s-monaco-vista-bar-btn"
              onClick={alternarVista}
              aria-pressed={mostrandoAlternativa}
              aria-label={etiquetaToggle}
            >
              <span>{etiquetaToggle}</span>
            </button>
          ) : null}
        </div>
      </div>
      {monacoError ? (
        <p className="s-monaco-vista-status" role="status">
          Editor no disponible; código en texto. Puedes copiar o descargar.
        </p>
      ) : null}
      {estadoCopia === "ok" ? (
        <p className="s-monaco-vista-status" role="status">
          Copiado al portapapeles.
        </p>
      ) : null}
      {estadoCopia === "error" ? (
        <p className="s-monaco-vista-status s-monaco-vista-status--error" role="status">
          No se pudo copiar. Usa Descargar o selecciona el texto a mano.
        </p>
      ) : null}
    </div>
  );
}
