"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createHighlighter, type Highlighter } from "shiki";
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

type Alternativa = {
  nombre: string;
  codigo: string;
  etiqueta: string;
};

type Props = {
  nombre: string;
  codigo: string;
  alternativa?: Alternativa;
  language?: MonacoLang;
};

const MIN_HEIGHT_PX = 128;

function maxAlturaViewport(): number {
  return typeof window !== "undefined" ? window.innerHeight * 0.9 : 900;
}

function shikiLang(lang: MonacoLang): "java" | "cpp" | "python" {
  return lang;
}

let highlighterPromise: Promise<Highlighter> | null = null;

function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ["dark-plus"],
      langs: ["java", "cpp", "python"],
    });
  }
  return highlighterPromise;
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

/**
 * Vista de código estática (Shiki dark-plus) con la misma barra que Monaco.
 * Alto = contenido (con wrap); scroll vertical solo si supera ~90vh.
 *
 * @author Agu1406
 * @since 13/12/2026
 * @version 1.1.0
 */
export function CodigoVista({
  nombre,
  codigo,
  alternativa,
  language: languageProp,
}: Props) {
  const language = languageProp ?? monacoLangFromNombre(nombre);
  const [vista, setVista] = useState<"base" | "alternativa">("base");
  const [fontSize, setFontSize] = useState(MONACO_FONT_BASE);
  const lineHeight = lineHeightFor(fontSize);
  const [alturaPx, setAlturaPx] = useState(MIN_HEIGHT_PX);
  const [scrollY, setScrollY] = useState(false);
  const [estadoCopia, setEstadoCopia] = useState<"idle" | "ok" | "error">(
    "idle",
  );
  const [htmlResaltado, setHtmlResaltado] = useState<string | null>(null);
  const [resaltoError, setResaltoError] = useState(false);
  const contenidoRef = useRef<HTMLDivElement>(null);

  const fuenteActiva =
    vista === "alternativa" && alternativa ? alternativa.codigo : codigo;
  const nombreActivo =
    vista === "alternativa" && alternativa ? alternativa.nombre : nombre;
  const langActivo =
    vista === "alternativa" && alternativa
      ? monacoLangFromNombre(alternativa.nombre)
      : language;

  const medirAltura = useCallback(() => {
    const nodo = contenidoRef.current;
    if (!nodo) return;
    const natural = Math.max(nodo.scrollHeight, MIN_HEIGHT_PX);
    const tope = maxAlturaViewport();
    setScrollY(natural > tope);
    setAlturaPx(Math.min(natural, tope));
  }, []);

  useEffect(() => {
    setFontSize(leerFontSize());
  }, []);

  useEffect(() => {
    let vivo = true;
    setHtmlResaltado(null);
    setResaltoError(false);
    void getHighlighter()
      .then(async (hl) => {
        const lang = shikiLang(langActivo);
        if (!hl.getLoadedLanguages().includes(lang)) {
          await hl.loadLanguage(lang);
        }
        const html = hl.codeToHtml(fuenteActiva, {
          lang: shikiLang(langActivo),
          theme: "dark-plus",
        });
        if (vivo) setHtmlResaltado(html);
      })
      .catch(() => {
        if (vivo) setResaltoError(true);
      });
    return () => {
      vivo = false;
    };
  }, [fuenteActiva, langActivo]);

  useLayoutEffect(() => {
    medirAltura();
  }, [medirAltura, htmlResaltado, resaltoError, fuenteActiva, fontSize]);

  useEffect(() => {
    const nodo = contenidoRef.current;
    if (!nodo || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => medirAltura());
    ro.observe(nodo);
    window.addEventListener("resize", medirAltura);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", medirAltura);
    };
  }, [medirAltura, htmlResaltado, resaltoError]);

  const frameStyle = useMemo(
    () =>
      ({
        height: `${alturaPx}px`,
        maxHeight: "90vh",
        overflowX: "hidden" as const,
        overflowY: scrollY ? ("auto" as const) : ("hidden" as const),
        "--s-codigo-vista-font-size": `${fontSize}px`,
        "--s-codigo-vista-line-height": `${lineHeight}px`,
      }) as React.CSSProperties,
    [alturaPx, scrollY, fontSize, lineHeight],
  );

  const cambiarFontSize = useCallback((delta: number) => {
    setFontSize((prev) => {
      const next = acotarFontSize(prev + delta);
      guardarFontSize(next);
      return next;
    });
  }, []);

  const copiar = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(fuenteActiva);
      setEstadoCopia("ok");
      window.setTimeout(() => setEstadoCopia("idle"), 2000);
    } catch {
      setEstadoCopia("error");
      window.setTimeout(() => setEstadoCopia("idle"), 2000);
    }
  }, [fuenteActiva]);

  const descargar = useCallback(() => {
    const blob = new Blob([fuenteActiva], {
      type: mimeFromLang(langActivo),
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = nombreActivo;
    a.click();
    URL.revokeObjectURL(url);
  }, [fuenteActiva, langActivo, nombreActivo]);

  const alternarVista = useCallback(() => {
    if (!alternativa) return;
    setVista((prev) => (prev === "base" ? "alternativa" : "base"));
  }, [alternativa]);

  const etiquetaToggle =
    vista === "alternativa"
      ? "Pendiente"
      : (alternativa?.etiqueta ?? "Solución");
  const mostrandoAlternativa = vista === "alternativa";

  return (
    <div className="s-codigo-vista s-monaco-vista">
      <div className="s-monaco-vista-chrome">
        <div className="s-monaco-vista-tabs">
          <span className="s-monaco-vista-tab" title={nombreActivo}>
            {nombreActivo}
          </span>
        </div>
        <div
          className="s-monaco-vista-frame s-codigo-vista-frame"
          style={frameStyle}
        >
          <div ref={contenidoRef} className="s-codigo-vista-medida">
            {htmlResaltado && !resaltoError ? (
              <div
                className="s-codigo-vista-shiki"
                dangerouslySetInnerHTML={{ __html: htmlResaltado }}
              />
            ) : (
              <pre className="s-monaco-vista-fallback s-codigo-vista-fallback">
                <code>{fuenteActiva}</code>
              </pre>
            )}
          </div>
        </div>
        <div
          className="s-monaco-vista-bar"
          role="toolbar"
          aria-label="Acciones del código"
        >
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
      {resaltoError ? (
        <p className="s-monaco-vista-status" role="status">
          Resaltado no disponible; código en texto plano.
        </p>
      ) : null}
      {estadoCopia === "ok" ? (
        <p className="s-monaco-vista-status" role="status">
          Copiado al portapapeles.
        </p>
      ) : null}
      {estadoCopia === "error" ? (
        <p
          className="s-monaco-vista-status s-monaco-vista-status--error"
          role="status"
        >
          No se pudo copiar. Usa Descargar o selecciona el texto a mano.
        </p>
      ) : null}
    </div>
  );
}
