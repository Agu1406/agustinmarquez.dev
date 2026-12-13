"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  createHighlighter,
  type Highlighter,
  type ShikiTransformer,
} from "shiki";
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

function shikiLang(lang: MonacoLang): "java" | "cpp" | "python" {
  return lang;
}

/** Gutter de números (estilo VS Code); una marca por línea lógica. */
function transformerNumerosLinea(): ShikiTransformer {
  return {
    name: "s-codigo-vista-line-numbers",
    line(node, line) {
      const props = node.properties ?? (node.properties = {});
      const prev = props.class;
      const classes = Array.isArray(prev)
        ? prev
        : typeof prev === "string"
          ? prev.split(/\s+/).filter(Boolean)
          : [];
      if (!classes.includes("s-codigo-vista-line")) {
        classes.push("s-codigo-vista-line");
      }
      props.class = classes.join(" ");
      props["data-line"] = String(line);
      const contenido = node.children;
      node.children = [
        {
          type: "element",
          tagName: "span",
          properties: {
            class: "s-codigo-vista-line-gutter",
            "aria-hidden": "true",
          },
          children: [{ type: "text", value: String(line) }],
        },
        {
          type: "element",
          tagName: "span",
          properties: { class: "s-codigo-vista-line-code" },
          children: contenido,
        },
      ];
    },
  };
}

function lineasCodigo(fuente: string): string[] {
  if (fuente.length === 0) return [""];
  return fuente.split("\n");
}

function FallbackConLineas({ codigo }: { codigo: string }) {
  const lineas = lineasCodigo(codigo);
  return (
    <pre className="s-monaco-vista-fallback s-codigo-vista-fallback">
      <code>
        {lineas.map((linea, i) => {
          const n = i + 1;
          return (
            <span
              key={n}
              className="s-codigo-vista-line"
              data-line={n}
            >
              <span className="s-codigo-vista-line-gutter" aria-hidden>
                {n}
              </span>
              <span className="s-codigo-vista-line-code">
                {linea}
              </span>
            </span>
          );
        })}
      </code>
    </pre>
  );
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
 * Alto natural al contenido (wrap); gutter de líneas estilo VS Code; sin scroll interno.
 *
 * @author Agu1406
 * @since 13/12/2026
 * @version 1.3.0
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
  const [estadoCopia, setEstadoCopia] = useState<"idle" | "ok" | "error">(
    "idle",
  );
  const [htmlResaltado, setHtmlResaltado] = useState<string | null>(null);
  const [resaltoError, setResaltoError] = useState(false);

  const fuenteActiva =
    vista === "alternativa" && alternativa ? alternativa.codigo : codigo;
  const nombreActivo =
    vista === "alternativa" && alternativa ? alternativa.nombre : nombre;
  const langActivo =
    vista === "alternativa" && alternativa
      ? monacoLangFromNombre(alternativa.nombre)
      : language;

  const gutterCh = useMemo(() => {
    const n = lineasCodigo(fuenteActiva).length;
    return Math.max(2, String(n).length);
  }, [fuenteActiva]);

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
          transformers: [transformerNumerosLinea()],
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

  const frameStyle = useMemo(
    () =>
      ({
        "--s-codigo-vista-font-size": `${fontSize}px`,
        "--s-codigo-vista-line-height": `${lineHeight}px`,
        "--s-codigo-vista-gutter-ch": String(gutterCh),
      }) as CSSProperties,
    [fontSize, lineHeight, gutterCh],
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

  let cuerpo: ReactNode;
  if (htmlResaltado && !resaltoError) {
    cuerpo = (
      <div
        className="s-codigo-vista-shiki"
        dangerouslySetInnerHTML={{ __html: htmlResaltado }}
      />
    );
  } else {
    cuerpo = <FallbackConLineas codigo={fuenteActiva} />;
  }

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
          {cuerpo}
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
