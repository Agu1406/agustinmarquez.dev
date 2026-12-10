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
 * Progreso del temario de una asignatura en memoria + localStorage tras hidratar.
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.0.0
 */
export function useProgresoTemario(asignaturaSlug: string) {
  const [mapa, setMapa] = useState<ProgresoMapa>({});
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const cargado = leerProgreso(asignaturaSlug);
    queueMicrotask(() => {
      setMapa(cargado);
      setListo(true);
    });
  }, [asignaturaSlug]);

  const estadoDe = useCallback(
    (slug: string): ProgresoEstado => getEstado(mapa, slug),
    [mapa],
  );

  const setEstado = useCallback(
    (slug: string, estado: ProgresoEstado) => {
      setMapa((prev) => {
        const next = setEstadoEnMapa(prev, slug, estado);
        escribirProgreso(asignaturaSlug, next);
        return next;
      });
    },
    [asignaturaSlug],
  );

  const ciclar = useCallback(
    (slug: string) => {
      setMapa((prev) => {
        const actual = getEstado(prev, slug);
        const nextEstado = cicloEstado(actual);
        const next = setEstadoEnMapa(prev, slug, nextEstado);
        escribirProgreso(asignaturaSlug, next);
        return next;
      });
    },
    [asignaturaSlug],
  );

  const borrarTodo = useCallback(() => {
    setMapa({});
    escribirProgreso(asignaturaSlug, {});
  }, [asignaturaSlug]);

  /** Solo unset → learning; no pisa done ni learning. */
  const marcarVisitado = useCallback(
    (slug: string) => {
      setMapa((prev) => {
        if (getEstado(prev, slug) !== "unset") return prev;
        const next = setEstadoEnMapa(prev, slug, "learning");
        escribirProgreso(asignaturaSlug, next);
        return next;
      });
    },
    [asignaturaSlug],
  );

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
