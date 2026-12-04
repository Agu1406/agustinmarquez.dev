"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { TeoriaEvaluacion, TeoriaTema } from "../../../lib/teoria/types";
import { JavaTemarioFiltro } from "./JavaTemarioFiltro";

type MapaBloque = {
  ev: TeoriaEvaluacion;
  count: number;
  primerGrupoId?: string;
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

function unaLinea(texto: string): string {
  return texto.replace(/\s+/g, " ").trim();
}

function TemaChevron() {
  return (
    <svg
      className="s-tema-chevron"
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
    >
      <path d="M7 4l6 6-6 6" />
    </svg>
  );
}

function parseEv(raw: string | null): TeoriaEvaluacion | null {
  if (raw === "EV1" || raw === "EV2" || raw === "EV3") return raw;
  return null;
}

/**
 * Mapa EV + selector exclusivo + listado de temas.
 */
export function JavaTemario({ slug, mapaEv, grupos }: Props) {
  const [ev, setEv] = useState<TeoriaEvaluacion>("EV1");

  useEffect(() => {
    const fromQuery = parseEv(
      new URLSearchParams(window.location.search).get("ev"),
    );
    if (fromQuery) setEv(fromQuery);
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

  return (
    <section id="temario-java" aria-labelledby="titulo-temario-java">
      <h2
        id="titulo-temario-java"
        className="s-muted s-mono text-sm uppercase tracking-wider"
      >
        Temario
      </h2>
      <p className="s-muted mt-3 max-w-xl text-base leading-relaxed">
        Tres evaluaciones. Elige una; solo se muestra esa. Cada tema abre los
        apuntes.
      </p>
      <ol className="s-proceso-list mt-6">
        {mapaEv.map((bloque) => (
          <li key={bloque.ev} className="s-proceso-step">
            <div className="s-proceso-step-body">
              <p className="s-muted s-mono text-sm tracking-wider">
                {bloque.ev}
                {bloque.count > 0
                  ? ` · ${bloque.count} tema${bloque.count === 1 ? "" : "s"}`
                  : " · sin temas aún"}
              </p>
              {bloque.count > 0 ? (
                <p className="mt-2">
                  <button
                    type="button"
                    className="s-link"
                    onClick={() => {
                      seleccionar(bloque.ev);
                      const target = bloque.primerGrupoId
                        ? document.getElementById(bloque.primerGrupoId)
                        : document.getElementById("temario-java");
                      target?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                  >
                    Ir a {bloque.ev}
                  </button>
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-10">
        <JavaTemarioFiltro value={ev} onChange={seleccionar}>
          {grupos.map((grupo, grupoIndex) => {
            const grupoEv = grupo.temas[0]?.evaluacion;
            return (
              <section
                key={grupo.titulo}
                data-ev={grupoEv ?? ""}
                className="s-java-grupo"
                aria-labelledby={`titulo-grupo-${grupoIndex}`}
              >
                <h3
                  id={`titulo-grupo-${grupoIndex}`}
                  className="s-muted s-mono text-sm uppercase tracking-wider font-normal"
                >
                  {grupo.titulo}
                </h3>
                <ol className="s-line mt-6 border-t">
                  {grupo.temas.map((tema) => (
                    <li key={tema.slug} className="s-line border-b">
                      <Link
                        href={`/clases/${slug}/teoria/${tema.slug}`}
                        className="group grid gap-2 py-6 md:grid-cols-[3rem_1fr_auto_auto] md:items-center md:gap-6"
                      >
                        <span className="s-muted s-mono text-sm">
                          {String(tema.orden).padStart(2, "0")}
                        </span>
                        <span>
                          <span className="block text-2xl font-medium tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                            {tema.titulo}
                          </span>
                          <span className="s-muted mt-1 block">
                            {unaLinea(tema.resumen)}
                          </span>
                        </span>
                        <span className="s-muted s-mono text-sm">
                          {tema.nivel} · {tema.lecturaMin} min
                        </span>
                        <TemaChevron />
                      </Link>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </JavaTemarioFiltro>
      </div>
    </section>
  );
}
