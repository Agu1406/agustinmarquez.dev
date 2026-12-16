"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SiteBand } from "../../../components/SiteBand";
import { contarProgreso } from "../../../lib/teoria/progresoLocal";
import type {
  TeoriaEvaluacion,
  TeoriaEvaluacionMeta,
  TeoriaTema,
} from "../../../lib/teoria/types";
import { ClaseTemarioFiltro } from "./ClaseTemarioFiltro";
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
  nombre: string;
  mapaEv: readonly MapaBloque[];
  grupos: readonly Grupo[];
  evaluaciones: Partial<Record<TeoriaEvaluacion, TeoriaEvaluacionMeta>>;
  alcanceTitulo?: string;
  alcanceLead?: string;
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
 *
 * @author Agu1406
 * @since 04/12/2026
 * @version 1.1.0
 */
export function ClaseTemario({
  slug,
  nombre,
  mapaEv,
  grupos,
  evaluaciones,
  alcanceTitulo,
  alcanceLead,
}: Props) {
  const [ev, setEv] = useState<TeoriaEvaluacion>("EV1");
  const { mapa, estadoDe, ciclar, borrarTodo, listo } =
    useProgresoTemario(slug);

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
      .getElementById(`temas-${slug}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const gruposEv = grupos.filter((g) => g.temas[0]?.evaluacion === ev);
  const slugsEv = gruposEv.flatMap((g) => g.temas.map((t) => t.slug));
  const resumen = contarProgreso(slugsEv, mapa);
  const lead =
    alcanceLead ??
    `Temario de ${nombre} en evaluaciones. Abajo, un resumen de cada bloque y cuánto material hay publicado.`;

  return (
    <>
      <SiteBand
        id={`temario-${slug}`}
        labelledBy={`titulo-alcance-${slug}`}
        className="scroll-mt-16"
      >
        <div id={`alcance-${slug}`}>
          <h2 id={`titulo-alcance-${slug}`} className="s-band-heading">
            {alcanceTitulo ?? `Temario de ${nombre}`}
          </h2>
          <p className="s-muted mx-auto mt-3 max-w-xl text-center s-text-body">
            {lead}
          </p>
          <ol className="s-proceso-list s-clase-temario-alcance-list mt-6">
            {mapaEv.map((bloque) => {
              const meta = evaluaciones[bloque.ev];
              if (!meta) return null;
              return (
                <li
                  key={bloque.ev}
                  className="s-proceso-step s-clase-temario-alcance-ev"
                >
                  <span
                    className="s-clase-temario-alcance-ev-index"
                    aria-hidden="true"
                  >
                    {bloque.ev}
                  </span>
                  <div className="s-proceso-step-body">
                    <h3 className="s-text-subhead font-medium tracking-tight">
                      {meta.titulo}
                    </h3>
                    <p className="s-muted mt-2 max-w-xl s-text-body">
                      {meta.resumen}
                    </p>
                    <ul className="s-muted mt-3 max-w-xl list-disc space-y-2 pl-5 s-text-ui">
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
                      <p className="s-muted s-mono m-0 s-text-ui tracking-wider">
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
                      {meta.pdf ? (
                        <a
                          href={`/clases/${slug}/${meta.pdf.archivo}`}
                          className="s-btn-secondary"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {meta.pdf.etiqueta}
                          <span className="sr-only">
                            {" "}
                            (se abre en una pestaña nueva)
                          </span>
                        </a>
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
        id={`temas-${slug}`}
        labelledBy={`titulo-temas-${slug}`}
        className="scroll-mt-16"
      >
        <h2 id={`titulo-temas-${slug}`} className="s-band-heading">
          Roadmap de {nombre}
        </h2>
        <p className="s-muted mx-auto mt-3 max-w-xl text-center s-text-body">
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
                  `¿Borrar todo el progreso del temario ${nombre} en este dispositivo?`,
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
          className="s-clase-temario-progreso-leyenda mt-5"
          aria-label="Leyenda del progreso"
        >
          <ul className="s-clase-temario-progreso-leyenda-list">
            <li className="s-clase-temario-diagrama-nodo s-clase-temario-diagrama-nodo--unset s-clase-temario-leyenda-muestra">
              <div className="s-clase-temario-diagrama-nodo-head">
                <span className="s-clase-temario-diagrama-nodo-head-meta">
                  <span className="s-clase-temario-diagrama-nodo-estado">
                    Pendiente
                  </span>
                </span>
                <ProgresoMarcaIcono estado="unset" />
              </div>
            </li>
            <li className="s-clase-temario-diagrama-nodo s-clase-temario-diagrama-nodo--learning s-clase-temario-leyenda-muestra">
              <div className="s-clase-temario-diagrama-nodo-head">
                <span className="s-clase-temario-diagrama-nodo-head-meta">
                  <span className="s-clase-temario-diagrama-nodo-estado">
                    En progreso
                  </span>
                </span>
                <ProgresoMarcaIcono estado="learning" />
              </div>
            </li>
            <li className="s-clase-temario-diagrama-nodo s-clase-temario-diagrama-nodo--done s-clase-temario-leyenda-muestra">
              <div className="s-clase-temario-diagrama-nodo-head">
                <span className="s-clase-temario-diagrama-nodo-head-meta">
                  <span className="s-clase-temario-diagrama-nodo-estado">
                    Completado
                  </span>
                </span>
                <ProgresoMarcaIcono estado="done" />
              </div>
            </li>
          </ul>
          <p className="s-muted mt-2 text-center s-text-ui">
            Pulsa la marca para cambiar de estado (en este orden).
          </p>
        </div>

        <div className="s-clase-temario-progreso-resumen mt-6">
          <p
            className="s-clase-temario-progreso-resumen-conteo s-muted s-mono s-text-ui tracking-wider"
            aria-live="polite"
          >
            {listo
              ? `${resumen.hechos} completados · ${resumen.enCurso} en progreso · ${resumen.porVer} pendientes`
              : "Cargando progreso…"}
          </p>
        </div>

        <div className="mt-4">
          <ClaseTemarioFiltro value={ev} onChange={seleccionar}>
            {gruposEv.length === 0 ? (
              <p className="s-muted s-text-body">Sin temas en esta evaluación.</p>
            ) : (
              <div className="s-clase-temario-diagrama flex flex-col gap-10">
                {gruposEv.map((grupo) => (
                  <section
                    key={grupo.titulo}
                    className="s-clase-temario-diagrama-grupo"
                    aria-label={grupo.titulo}
                  >
                    <h3 className="s-muted s-mono s-text-ui uppercase tracking-wider">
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
          </ClaseTemarioFiltro>
        </div>
      </SiteBand>
    </>
  );
}
