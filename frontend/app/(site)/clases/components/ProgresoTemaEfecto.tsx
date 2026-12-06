"use client";

import { useEffect } from "react";
import { ProgresoMarca } from "./ProgresoMarca";
import { useProgresoTemario } from "./useProgresoTemario";

type Props = {
  temaSlug: string;
  temaTitulo: string;
};

/**
 * Al abrir un apunte Java: unset → learning. Control de ciclo en cabecera.
 */
export function ProgresoTemaEfecto({ temaSlug, temaTitulo }: Props) {
  const { estadoDe, ciclar, marcarVisitado, listo } = useProgresoTemario();

  useEffect(() => {
    if (!listo) return;
    marcarVisitado(temaSlug);
  }, [listo, temaSlug, marcarVisitado]);

  const estado = estadoDe(temaSlug);

  return (
    <p className="s-java-progreso-tema mt-4 flex items-center gap-3">
      <ProgresoMarca
        estado={estado}
        temaTitulo={temaTitulo}
        onCiclar={() => ciclar(temaSlug)}
      />
      <span className="s-muted s-mono text-sm tracking-wider">
        {estado === "done"
          ? "Hecho (en este dispositivo)"
          : estado === "learning"
            ? "En curso (en este dispositivo)"
            : "No visto"}
      </span>
    </p>
  );
}
