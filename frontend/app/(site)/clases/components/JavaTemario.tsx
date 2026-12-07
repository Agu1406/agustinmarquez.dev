"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteBand } from "../../../components/SiteBand";
import { JAVA_EVALUACIONES } from "../../../lib/teoria/javaEvaluaciones";
import { contarProgreso } from "../../../lib/teoria/progresoLocal";
import type { TeoriaEvaluacion, TeoriaTema } from "../../../lib/teoria/types";
import { JavaTemarioFiltro } from "./JavaTemarioFiltro";
import { ProgresoMarcaIcono } from "./ProgresoMarca";
import { TemarioMapaNodos } from "./TemarioMapaNodos";
import { useProgresoTemario } from "./useProgresoTemario";

type MapaBloque = {
  ev: TeoriaEvaluacion;
  count: number;
  minutosTotal: number;
  unidades: readonly string[];
};

type Grupo = {
  titulo: string;
  temas: TeoriaTema[];
};

type Props = {
  slug: string;
  mapaEv: readonly MapaBloque[];
  grupos: readonly Grupo[];
};

function parseEv(raw: string | null): TeoriaEvaluacion | null {
  if (raw === "EV1" || raw === "EV2" || raw === "EV3") return raw;
  return null;
}

function etiquetaUt(grupo: Grupo): string {
  const unidad = grupo.temas[0]?.unidad?.trim();
  if (unidad) return unidad;
  const partes = grupo.titulo.split(" · ").map((p) => p.trim()).filter(Boolean);
  if (partes.length >= 2) return partes.slice(1).join(" · ");
  return grupo.titulo;
}

/**
 * Alcance (franja clara) + Temas diagrama de nodos (franja oscura).
 */
export function JavaTemario({ slug, mapaEv, grupos }: Props) {
  const [ev, setEv] = useState<TeoriaEvaluacion>("EV1");
  const { mapa, estadoDe, ciclar, borrarTodo, listo } = useProgresoTemario();

  useEffect(() => {
    const fromQuery = parseEv(
      new URLSearchParams(window.location.search).get("ev"),
    );
    if (!fromQuery) return;
    queueMicrotask(() => {
      setEv(fromQuery);
    });
  }, []);

  function seleccionar(next: TeoriaEvaluacion) {
    setEv(next);
    const url = new URL(window.location.href);
    if (next === "EV1") {
      url.searchParams.delete("ev");
    } else {
      url.searchParams.set("ev", next);
    }
    window.history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  function verTemas(next: TeoriaEvaluacion) {
    seleccionar(next);
    document
      .getElementById("temas-java")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const gruposEv = grupos.filter((g) => g.temas[0]?.evaluacion === ev);
  const slugsEv = gruposEv.flatMap((g) => g.temas.map((t) => t.slug));
  const resumen = contarProgreso(slugsEv, mapa);

  return (
    <>
      <SiteBand
        id="temario-java"
        labelledBy="titulo-alcance-java"
        className="scroll-mt-16"
      >
        <div id="alcance-java">
          <h2 id="titulo-alcance-java" className="s-band-heading">
            Qué cubre el temario
          </h2>
          <p className="s-muted mx-auto mt-3 max-w-xl text-center text-base leading-relaxed">
            Módulo Programación (LOE 0485), en tres evaluaciones (EV1–EV3) y
            resultados de aprendizaje RA1–RA9. Abajo, un resumen de cada bloque
            y cuánto material hay publicado.
          </p>
          <ol className="s-proceso-list s-java-alcance-list mt-6">
            {mapaEv.map((bloque) => {
              const meta = JAVA_EVALUACIONES[bloque.ev];
              return (
                <li
                  key={bloque.ev}
                  className="s-proceso-step s-java-alcance-ev"
                >
                  <span className="s-java-alcance-ev-index" aria-hidden="true">
                    {bloque.ev}
                  </span>
                  <div className="s-proceso-step-body">
                    <h3 className="text-xl font-medium tracking-tight">
                      {meta.titulo}
                    </h3>
                    <p className="s-muted mt-2 max-w-xl text-base leading-relaxed">
                      {meta.resumen}
                    </p>
                    <ul className="s-muted mt-3 max-w-xl list-disc space-y-2 pl-5 text-sm leading-relaxed">
                      {meta.ras.map((ra) => (
                        <li key={ra.codigo}>
                          <span className="font-medium text-[var(--s-text)]">
                            {ra.codigo} — {ra.titulo}.
                          </span>{" "}
                          {ra.cubre}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                      <p className="s-muted s-mono m-0 text-sm tracking-wider">
                        {bloque.count > 0
                          ? `${bloque.count} tema${bloque.count === 1 ? "" : "s"} · ~${bloque.minutosTotal} min`
                          : "Sin temas aún"}
                      </p>
                      {bloque.count > 0 ? (
                        <button
                          type="button"
                          className="s-btn-secondary"
                          onClick={() => verTemas(bloque.ev)}
                        >
                          Ver temas de {bloque.ev}
                        </button>
                      ) : null}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </SiteBand>

      <SiteBand
        dark
        id="temas-java"
        labelledBy="titulo-temas-java"
        className="scroll-mt-16"
      >
        <h2
          id="titulo-temas-java"
          className="s-band-heading"
        >
          Temario Java: unidades y apuntes
        </h2>
        <p className="s-muted mx-auto mt-3 max-w-xl text-center text-base leading-relaxed">
          Elige la evaluación. Cada caja es un tema: el título abre el apunte y
          la marca de la esquina cicla tu progreso. ¿Te gustaría saber{" "}
          <Link href="/cookies" className="s-link">
            cómo guardamos estos datos
          </Link>
          ? Puedes eliminar tus datos{" "}
          <button
            type="button"
            className="s-link"
            disabled={!listo}
            onClick={() => {
              if (
                window.confirm(
                  "¿Borrar todo el progreso del temario Java en este dispositivo?",
                )
              ) {
                borrarTodo();
              }
            }}
          >
            haciendo clic aquí
          </button>
          .
        </p>

        <div
          className="s-java-progreso-leyenda mt-5"
          aria-label="Leyenda del progreso"
        >
          <ul className="s-java-progreso-leyenda-list">
            <li className="s-java-diagrama-nodo s-java-diagrama-nodo--unset s-java-leyenda-muestra">
              <div className="s-java-diagrama-nodo-head">
                <span className="s-java-diagrama-nodo-head-meta">
                  <span className="s-java-diagrama-nodo-estado">Pendiente</span>
                </span>
                <ProgresoMarcaIcono estado="unset" />
              </div>
            </li>
            <li className="s-java-diagrama-nodo s-java-diagrama-nodo--learning s-java-leyenda-muestra">
              <div className="s-java-diagrama-nodo-head">
                <span className="s-java-diagrama-nodo-head-meta">
                  <span className="s-java-diagrama-nodo-estado">
                    En progreso
                  </span>
                </span>
                <ProgresoMarcaIcono estado="learning" />
              </div>
            </li>
            <li className="s-java-diagrama-nodo s-java-diagrama-nodo--done s-java-leyenda-muestra">
              <div className="s-java-diagrama-nodo-head">
                <span className="s-java-diagrama-nodo-head-meta">
                  <span className="s-java-diagrama-nodo-estado">Completado</span>
                </span>
                <ProgresoMarcaIcono estado="done" />
              </div>
            </li>
          </ul>
          <p className="s-muted mt-2 text-center text-sm leading-relaxed">
            Pulsa la marca para cambiar de estado (en este orden).
          </p>
        </div>

        <div className="s-java-progreso-resumen mt-6">
          <p
            className="s-java-progreso-resumen-conteo s-muted s-mono text-sm tracking-wider"
            aria-live="polite"
          >
            {listo
              ? `${resumen.hechos} completados · ${resumen.enCurso} en progreso · ${resumen.porVer} pendientes`
              : "Cargando progreso…"}
          </p>
        </div>

        <div className="mt-4">
          <JavaTemarioFiltro value={ev} onChange={seleccionar}>
            {gruposEv.length === 0 ? (
              <p className="s-muted text-base">Sin temas en esta evaluación.</p>
            ) : (
              <div className="s-java-diagrama flex flex-col gap-10">
                {gruposEv.map((grupo) => (
                  <section
                    key={grupo.titulo}
                    className="s-java-diagrama-grupo"
                    aria-label={grupo.titulo}
                  >
                    <h3 className="s-muted s-mono text-sm uppercase tracking-wider">
                      {etiquetaUt(grupo)}
                    </h3>
                    <TemarioMapaNodos
                      slugAsignatura={slug}
                      temas={grupo.temas}
                      estadoDe={estadoDe}
                      onCiclar={ciclar}
                    />
                  </section>
                ))}
              </div>
            )}
          </JavaTemarioFiltro>
        </div>
      </SiteBand>
    </>
  );
}
