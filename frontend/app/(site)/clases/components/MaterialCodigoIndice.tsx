"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MaterialCodigo } from "./MaterialCodigo";

export type MaterialCodigoItem = {
  id: string;
  titulo: string;
  objetivo?: string;
  nombre: string;
  codigo: string;
  resuelto?: { nombre: string; codigo: string };
  /** Texto bajo el título cuando no hay .java (prácticas). */
  nota?: string;
};

type Props = {
  items: MaterialCodigoItem[];
  /** Clave en query: ej | pr */
  queryKey: "ej" | "pr";
  /** id de la sección para scroll (#material-ejercicios). */
  sectionId: string;
  selectorLabel: string;
  emptyMessage: string;
};

function indiceDesdeQuery(
  items: MaterialCodigoItem[],
  raw: string | null,
): number {
  if (!raw) return 0;
  const idx = items.findIndex((item) => item.id === raw);
  return idx >= 0 ? idx : 0;
}

/**
 * Lista de ejercicios o prácticas: un ítem visible + selector y ?ej= / ?pr=.
 *
 * @author Agu1406
 * @since 13/12/2026
 * @version 1.0.0
 */
export function MaterialCodigoIndice({
  items,
  queryKey,
  sectionId,
  selectorLabel,
  emptyMessage,
}: Props) {
  const searchParams = useSearchParams();
  const queryId = searchParams.get(queryKey);

  const indiceInicial = useMemo(
    () => indiceDesdeQuery(items, queryId),
    [items, queryId],
  );
  const [indice, setIndice] = useState(indiceInicial);

  useEffect(() => {
    setIndice(indiceInicial);
  }, [indiceInicial]);

  const sincUrl = useCallback(
    (id: string) => {
      const url = new URL(window.location.href);
      url.searchParams.set(queryKey, id);
      if (!url.hash) url.hash = sectionId;
      window.history.replaceState(null, "", url);
    },
    [queryKey, sectionId],
  );

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    const query = new URLSearchParams(window.location.search).get(queryKey);
    if (hash === sectionId || query) {
      window.requestAnimationFrame(() => {
        document.getElementById(sectionId)?.scrollIntoView({ block: "start" });
      });
    }
  }, [queryKey, sectionId]);

  const elegir = useCallback(
    (next: number) => {
      const item = items[next];
      if (!item) return;
      setIndice(next);
      sincUrl(item.id);
    },
    [items, sincUrl],
  );

  if (items.length === 0) {
    return <p className="mt-6 s-muted">{emptyMessage}</p>;
  }

  const actual = items[indice] ?? items[0]!;

  return (
    <div className="mt-8">
      {items.length > 1 ? (
        <nav
          className="s-tema-material-codigo-indice"
          aria-label={selectorLabel}
        >
          <p className="s-tema-material-indice-label s-muted s-text-ui">
            {selectorLabel}
          </p>
          <ul className="s-tema-material-codigo-indice-list" role="list">
            {items.map((item, i) => {
              const activo = i === indice;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    className={
                      activo
                        ? "s-tema-material-codigo-indice-btn s-tema-material-codigo-indice-btn--activo"
                        : "s-tema-material-codigo-indice-btn"
                    }
                    aria-current={activo ? "true" : undefined}
                    onClick={() => elegir(i)}
                  >
                    {item.titulo}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}

      <section
        className="mt-8"
        aria-label={actual.titulo}
        id={`${sectionId}-${actual.id}`}
      >
        <h3 className="s-teoria-h3">{actual.titulo}</h3>
        {actual.objetivo ? (
          <p className="s-muted mt-2 s-text-ui">{actual.objetivo}</p>
        ) : null}
        {actual.nota ? (
          <p className="s-muted mt-2 s-text-ui">{actual.nota}</p>
        ) : null}
        {actual.codigo ? (
          <MaterialCodigo
            nombre={actual.nombre}
            codigo={actual.codigo}
            resuelto={actual.resuelto}
          />
        ) : null}
      </section>
    </div>
  );
}