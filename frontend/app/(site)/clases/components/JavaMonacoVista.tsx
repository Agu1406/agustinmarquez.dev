"use client";

import Editor, { type OnMount } from "@monaco-editor/react";
import { useCallback, useMemo, useState } from "react";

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
};

const FONT_SIZE = 14;
const LINE_HEIGHT = 19;
const PAD_Y = 24;
const MIN_HEIGHT_PX = 128;

function estimarAltura(fuente: string): number {
  const lineas = Math.max(fuente.split("\n").length, 4);
  const contenido = lineas * LINE_HEIGHT + PAD_Y;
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
 * Monaco Java incrustado. Barra inferior tipo VS Code; fold; restaurar.
 * Con `alternativa`, un botón cicla pendiente ↔ solución con borradores separados.
 */
export function JavaMonacoVista({
  nombre,
  codigo,
  readOnly = true,
  alternativa,
}: Props) {
  const [vista, setVista] = useState<"base" | "alternativa">("base");
  const [borradorBase, setBorradorBase] = useState(codigo);
  const [borradorAlt, setBorradorAlt] = useState(alternativa?.codigo ?? "");
  const [alturaPx, setAlturaPx] = useState(() => estimarAltura(codigo));
  const [estadoCopia, setEstadoCopia] = useState<"idle" | "ok" | "error">(
    "idle",
  );
  const [codigoBaseVisto, setCodigoBaseVisto] = useState(codigo);
  const [codigoAltVisto, setCodigoAltVisto] = useState(alternativa?.codigo);

  const codigoAlt = alternativa?.codigo;

  /* Sync borradores cuando cambian las fuentes (patrón props→state en render). */
  if (codigo !== codigoBaseVisto) {
    setCodigoBaseVisto(codigo);
    setBorradorBase(codigo);
    if (vista === "base") setAlturaPx(estimarAltura(codigo));
  }
  if (codigoAlt !== codigoAltVisto) {
    setCodigoAltVisto(codigoAlt);
    if (codigoAlt === undefined) {
      setVista("base");
      setBorradorAlt("");
    } else {
      setBorradorAlt(codigoAlt);
      if (vista === "alternativa") setAlturaPx(estimarAltura(codigoAlt));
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
      };
    },
    [ajustarAltura],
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
    const blob = new Blob([texto], { type: "text/x-java;charset=utf-8" });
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
      setAlturaPx(estimarAltura(alternativa.codigo));
      return;
    }
    setBorradorBase(codigo);
    setAlturaPx(estimarAltura(codigo));
  }, [vista, alternativa, codigo]);

  const alternarVista = useCallback(() => {
    if (!alternativa) return;
    setVista((prev) => {
      const next = prev === "base" ? "alternativa" : "base";
      const fuente =
        next === "alternativa" ? alternativa.codigo : codigo;
      const borrador =
        next === "alternativa" ? borradorAlt : borradorBase;
      setAlturaPx(estimarAltura(readOnly ? fuente : borrador));
      return next;
    });
  }, [alternativa, codigo, borradorAlt, borradorBase, readOnly]);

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
          className="s-monaco-vista-frame"
          style={{ minHeight: alturaCss }}
        >
          <Editor
            height={alturaCss}
            defaultLanguage="java"
            language="java"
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
              fontSize: FONT_SIZE,
              lineHeight: LINE_HEIGHT,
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
        </div>
        <div className="s-monaco-vista-bar" role="toolbar" aria-label="Acciones del código">
          <button
            type="button"
            className="s-monaco-vista-bar-btn"
            onClick={copiar}
          >
            <IconoCopiar />
            <span>Copiar</span>
          </button>
          <button
            type="button"
            className="s-monaco-vista-bar-btn"
            onClick={descargar}
          >
            <IconoDescargar />
            <span>Descargar</span>
          </button>
          {!readOnly ? (
            <button
              type="button"
              className="s-monaco-vista-bar-btn"
              onClick={restaurar}
              disabled={!modificado}
            >
              <IconoRestaurar />
              <span>Restaurar</span>
            </button>
          ) : null}
          {alternativa ? (
            <button
              type="button"
              className="s-monaco-vista-bar-btn"
              onClick={alternarVista}
              aria-pressed={mostrandoAlternativa}
            >
              <span>{etiquetaToggle}</span>
            </button>
          ) : null}
        </div>
      </div>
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
