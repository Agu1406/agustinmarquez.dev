"use client";

import { useCallback, useEffect, useState } from "react";
import {
  cicloEstado,
  escribirProgreso,
  getEstado,
  leerProgreso,
  setEstadoEnMapa,
  type ProgresoEstado,
  type ProgresoMapa,
} from "../../../lib/teoria/progresoLocal";

/**
 * Progreso del temario Java en memoria + localStorage tras hidratar.
 */
export function useProgresoTemario() {
  const [mapa, setMapa] = useState<ProgresoMapa>({});
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const cargado = leerProgreso();
    queueMicrotask(() => {
      setMapa(cargado);
      setListo(true);
    });
  }, []);

  const estadoDe = useCallback(
    (slug: string): ProgresoEstado => getEstado(mapa, slug),
    [mapa],
  );

  const setEstado = useCallback((slug: string, estado: ProgresoEstado) => {
    setMapa((prev) => {
      const next = setEstadoEnMapa(prev, slug, estado);
      escribirProgreso(next);
      return next;
    });
  }, []);

  const ciclar = useCallback((slug: string) => {
    setMapa((prev) => {
      const actual = getEstado(prev, slug);
      const nextEstado = cicloEstado(actual);
      const next = setEstadoEnMapa(prev, slug, nextEstado);
      escribirProgreso(next);
      return next;
    });
  }, []);

  const borrarTodo = useCallback(() => {
    setMapa({});
    escribirProgreso({});
  }, []);

  /** Solo unset → learning; no pisa done ni learning. */
  const marcarVisitado = useCallback((slug: string) => {
    setMapa((prev) => {
      if (getEstado(prev, slug) !== "unset") return prev;
      const next = setEstadoEnMapa(prev, slug, "learning");
      escribirProgreso(next);
      return next;
    });
  }, []);

  return {
    mapa,
    listo,
    estadoDe,
    setEstado,
    ciclar,
    borrarTodo,
    marcarVisitado,
  };
}
