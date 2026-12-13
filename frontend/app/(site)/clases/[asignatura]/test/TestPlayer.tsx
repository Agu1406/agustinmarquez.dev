"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Breadcrumbs } from "../../../../components/Breadcrumbs";
import { etiquetaAlcance, etiquetaModo } from "../../../../lib/tests/config";
import { panelDePregunta } from "../../../../lib/tests/panelPregunta";
import { barajar } from "../../../../lib/tests/shuffle";
import type {
  Pregunta,
  PreguntaBarajada,
  TestConfig,
} from "../../../../lib/tests/types";
import { CodigoVista } from "../../components/CodigoVista";
import { monacoLangFromAsignatura } from "../../components/monacoLang";

type Sesion = {
  preguntas: PreguntaBarajada[];
  respuestas: Record<string, string>;
  comprobadas: string[];
  t0: number;
};

type Props = {
  slug: string;
  nombre: string;
  config: TestConfig;
  preguntas: Pregunta[];
};

const TEST_LEGAL_LINKS = [
  { href: "/aviso-legal", label: "Aviso legal" },
  { href: "/privacidad", label: "Privacidad" },
  { href: "/derechos", label: "Derechos" },
  { href: "/cookies", label: "Cookies" },
] as const;

function claveSesion(slug: string, config: TestConfig): string {
  return `clases:${slug}:${config.alcance}:${config.modo}:${config.aleatorio ? "aleatorio" : "fijo"}:${config.cronometro ? "crono" : "no"}`;
}

function montarSesion(preguntas: Pregunta[], config: TestConfig): Sesion {
  const orden = config.aleatorio ? barajar(preguntas) : [...preguntas];
  return {
    preguntas: orden.map((pregunta) => ({
      ...pregunta,
      opciones: config.aleatorio
        ? barajar(pregunta.opciones)
        : [...pregunta.opciones],
    })),
    respuestas: {},
    comprobadas: [],
    t0: Date.now(),
  };
}

function leerSesion(clave: string): Sesion | null {
  try {
    const crudo = sessionStorage.getItem(clave);
    if (!crudo) return null;
    const data = JSON.parse(crudo) as Sesion;
    if (!Array.isArray(data.preguntas) || data.preguntas.length === 0) {
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function formatoTiempo(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function extensionDeSlug(slug: string): string {
  if (slug === "cpp") return "cpp";
  if (slug === "python") return "py";
  if (slug === "c") return "c";
  return "java";
}

export default function TestPlayer({ slug, nombre, config, preguntas }: Props) {
  const router = useRouter();
  const clave = useMemo(() => claveSesion(slug, config), [slug, config]);
  const lang = useMemo(() => monacoLangFromAsignatura(slug), [slug]);
  const [sesion, setSesion] = useState<Sesion | null>(null);
  const [indice, setIndice] = useState(0);
  const [ahora, setAhora] = useState(0);
  const [terminado, setTerminado] = useState(false);

  useEffect(() => {
    const guardada = leerSesion(clave);
    const siguiente = guardada ?? montarSesion(preguntas, config);
    /* El orden aleatorio y sessionStorage solo existen en el cliente. */
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- hidratar sesión local */
    setSesion(siguiente);
    setAhora(Date.now());
    sessionStorage.setItem(clave, JSON.stringify(siguiente));
  }, [clave, config, preguntas]);

  useEffect(() => {
    if (!config.cronometro || terminado || !sesion) return;
    const id = window.setInterval(() => setAhora(Date.now()), 250);
    return () => window.clearInterval(id);
  }, [config.cronometro, terminado, sesion]);

  useEffect(() => {
    if (!sesion || terminado) return;
    document.documentElement.classList.add("s-test-playing");
    return () => {
      document.documentElement.classList.remove("s-test-playing");
    };
  }, [sesion, terminado]);

  function guardar(siguiente: Sesion) {
    setSesion(siguiente);
    sessionStorage.setItem(clave, JSON.stringify(siguiente));
  }

  function reiniciar() {
    sessionStorage.removeItem(clave);
    const nueva = montarSesion(preguntas, config);
    setIndice(0);
    setTerminado(false);
    setAhora(Date.now());
    guardar(nueva);
  }

  function salirAConfig() {
    sessionStorage.removeItem(clave);
    const entrada = config.modo === "examen" ? "examen" : "ayuda";
    router.push(`/clases/${slug}/test?entrada=${entrada}`);
  }

  if (!sesion) {
    return <p className="s-muted">Preparando el test.</p>;
  }

  const total = sesion.preguntas.length;
  const transcurrido = Math.max(0, ahora - sesion.t0);
  const aciertos = sesion.preguntas.filter(
    (pregunta) => sesion.respuestas[pregunta.id] === pregunta.correcta,
  ).length;

  if (terminado) {
    return (
      <div className="flex flex-col gap-12">
        <div>
          <Breadcrumbs
            items={[
              { label: "Clases", href: "/clases" },
              { label: nombre, href: `/clases/${slug}` },
              { label: "Resultado" },
            ]}
          />
          <h1 className="mt-4 s-text-display font-semibold tracking-tight">
            {aciertos} de {total}
          </h1>
          <p className="s-muted mt-4 s-text-lead">
            {etiquetaAlcance(config.alcance)}. {etiquetaModo(config.modo)}.
            {config.cronometro ? ` Tiempo ${formatoTiempo(transcurrido)}.` : ""}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <button type="button" className="s-btn" onClick={reiniciar}>
              Repetir
            </button>
            <button type="button" className="s-btn-secondary" onClick={salirAConfig}>
              Volver a configurar
            </button>
            <Link href={`/clases/${slug}`} className="s-link">
              Volver a {nombre}
            </Link>
          </div>
        </div>

        <ol className="s-line border-t">
          {sesion.preguntas.map((pregunta, i) => {
            const marcada = sesion.respuestas[pregunta.id];
            const bien = marcada === pregunta.correcta;
            const correcta = pregunta.opciones.find(
              (opcion) => opcion.id === pregunta.correcta,
            );
            const elegida = pregunta.opciones.find(
              (opcion) => opcion.id === marcada,
            );
            return (
              <li key={pregunta.id} className="s-line border-b py-8">
                <p className="s-muted s-mono s-text-ui">
                  {String(i + 1).padStart(2, "0")} · {pregunta.tema} ·{" "}
                  {pregunta.tipo === "teoria" ? "Teoría" : "Práctica"} ·{" "}
                  {bien ? "Acierto" : "Fallo"}
                </p>
                <p className="mt-3 s-text-lead">
                  {pregunta.enunciado}
                </p>
                <p className="mt-4">
                  Tu respuesta: {elegida?.texto ?? "Sin contestar"}
                </p>
                {!bien && <p className="mt-2">Correcta: {correcta?.texto}</p>}
                <p className="s-muted mt-4 leading-relaxed">
                  {pregunta.explicacion}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  const pregunta = sesion.preguntas[indice];
  if (!pregunta) {
    return <p className="s-muted">No hay preguntas con este filtro.</p>;
  }

  const marcada = sesion.respuestas[pregunta.id];
  const comprobada = sesion.comprobadas.includes(pregunta.id);
  const esAyuda = config.modo === "ayuda";
  const bloqueada = esAyuda && comprobada;
  const acerto = marcada === pregunta.correcta;
  const panel = panelDePregunta(pregunta);
  const tituloPregunta =
    panel.kind === "code" ? panel.titulo : pregunta.enunciado;
  const enunciadoAccesible =
    panel.kind === "code" ? pregunta.enunciado : tituloPregunta;

  function marcar(opcionId: string) {
    if (bloqueada || !sesion || !pregunta) return;
    const siguiente: Sesion = {
      ...sesion,
      respuestas: { ...sesion.respuestas, [pregunta.id]: opcionId },
    };
    if (esAyuda) {
      siguiente.comprobadas = sesion.comprobadas.includes(pregunta.id)
        ? sesion.comprobadas
        : [...sesion.comprobadas, pregunta.id];
    }
    guardar(siguiente);
  }

  function continuar() {
    if (!sesion || !pregunta) return;
    if (indice + 1 >= total) {
      setAhora(Date.now());
      setTerminado(true);
      return;
    }
    setIndice((valor) => valor + 1);
  }

  function anterior() {
    if (indice <= 0) return;
    setIndice((valor) => valor - 1);
  }

  const puedeSeguir = esAyuda ? comprobada : Boolean(marcada);
  const etiquetaSiguiente =
    indice + 1 >= total ? "Ver resultado" : "Siguiente";

  return (
    <div className="s-test-player flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="s-muted s-text-ui">
            <Link href={`/clases/${slug}`} className="s-link">
              {nombre}
            </Link>
            <span aria-hidden="true"> · </span>
            <span>
              {etiquetaAlcance(config.alcance)}, {etiquetaModo(config.modo)}
            </span>
          </p>
          <p className="s-mono mt-3 s-text-ui">
            {String(indice + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
            <span className="s-muted"> · {pregunta.tema}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {config.cronometro ? (
            <p className="s-mono s-text-lead" aria-live="off">
              <span className="sr-only">Tiempo transcurrido: </span>
              {formatoTiempo(transcurrido)}
            </p>
          ) : null}
          <button type="button" className="s-link" onClick={salirAConfig}>
            Salir a configurar
          </button>
        </div>
      </div>

      <nav className="s-test-player-legal" aria-label="Enlaces legales">
        <ul>
          {TEST_LEGAL_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="s-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div
        className="s-progress"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={indice + 1}
        aria-label={`Pregunta ${indice + 1} de ${total}`}
      >
        <span style={{ width: `${((indice + 1) / total) * 100}%` }} />
      </div>

      <div className="s-test-player-split">
        <div className="s-test-player-main">
          <h1 className="s-test-player-enunciado s-text-subhead font-semibold tracking-tight">
            {enunciadoAccesible}
          </h1>
          {panel.kind === "code" ? (
            <p className="s-muted s-mono mt-3 s-text-ui">
              {pregunta.tipo === "teoria" ? "Teoría" : "Práctica"} ·{" "}
              {tituloPregunta}
            </p>
          ) : (
            <p className="s-muted s-mono mt-3 s-text-ui">
              {pregunta.tipo === "teoria" ? "Teoría" : "Práctica"}
            </p>
          )}

          <div
            role="radiogroup"
            aria-label="Respuestas"
            className="s-test-player-opciones mt-6 flex flex-col"
          >
            {pregunta.opciones.map((opcion) => {
              const seleccionada = marcada === opcion.id;
              let estado: "idle" | "correcta" | "incorrecta" | "solucion" =
                "idle";
              if (bloqueada) {
                if (opcion.id === pregunta.correcta) estado = "correcta";
                else if (seleccionada) estado = "incorrecta";
              } else if (seleccionada) {
                estado = "solucion";
              }
              return (
                <button
                  key={opcion.id}
                  type="button"
                  role="radio"
                  aria-checked={seleccionada}
                  data-estado={estado}
                  className="s-choice"
                  disabled={bloqueada}
                  onClick={() => marcar(opcion.id)}
                >
                  {opcion.texto}
                </button>
              );
            })}
          </div>

          {bloqueada ? (
            <p role="status" className={`mt-6 ${acerto ? "s-ok" : "s-ko"}`}>
              {acerto ? "Correcta. " : "Incorrecta. "}
              {pregunta.explicacion}
            </p>
          ) : null}

          <div className="s-test-player-nav-desktop mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="s-btn-secondary"
              disabled={indice === 0}
              onClick={anterior}
            >
              Anterior
            </button>
            <button
              type="button"
              className="s-btn"
              disabled={!puedeSeguir}
              onClick={continuar}
            >
              {etiquetaSiguiente}
            </button>
            <button type="button" className="s-link" onClick={reiniciar}>
              Empezar de nuevo
            </button>
          </div>
        </div>

        <aside className="s-test-player-panel" aria-label="Contexto de la pregunta">
          {panel.kind === "code" ? (
            <CodigoVista
              key={`${pregunta.id}-code`}
              nombre={`pregunta.${extensionDeSlug(slug)}`}
              codigo={panel.codigo}
              language={lang}
            />
          ) : (
            <div className="s-test-player-panel-texto">
              <p className="s-muted s-mono s-text-ui tracking-wider">
                {panel.titulo}
              </p>
              <p className="mt-4 s-text-body">{panel.texto}</p>
              {bloqueada ? (
                <p className="s-muted mt-6 s-text-ui">
                  {pregunta.explicacion}
                </p>
              ) : (
                <p className="s-muted mt-6 s-text-ui">
                  Lee el enunciado con calma y elige la opción. En modo ayuda
                  verás la explicación al responder.
                </p>
              )}
            </div>
          )}
        </aside>
      </div>

      <div
        className="s-sticky-cta s-test-player-sticky-nav"
        role="navigation"
        aria-label="Navegación del test"
      >
        <button
          type="button"
          className="s-sticky-cta-btn"
          disabled={indice === 0}
          onClick={anterior}
        >
          <span>Anterior</span>
        </button>
        <button
          type="button"
          className="s-sticky-cta-btn"
          disabled={!puedeSeguir}
          onClick={continuar}
        >
          <span>{etiquetaSiguiente}</span>
        </button>
      </div>
    </div>
  );
}