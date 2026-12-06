"use client";

import { useEffect } from "react";
import { labelEstado } from "../../../lib/teoria/progresoLocal";
import { ProgresoMarca } from "./ProgresoMarca";
import { useProgresoTemario } from "./useProgresoTemario";

type Props = {
  temaSlug: string;
  temaTitulo: string;
};

/**
 * Al abrir un apunte Java: pendiente → en progreso. Control de ciclo en cabecera.
 */
export function ProgresoTemaEfecto({ temaSlug, temaTitulo }: Props) {
  const { estadoDe, ciclar, marcarVisitado, listo } = useProgresoTemario();

  useEffect(() => {
    if (!listo) return;
    marcarVisitado(temaSlug);
  }, [listo, temaSlug, marcarVisitado]);

  const estado = estadoDe(temaSlug);

  return (
    <p className="s-java-progreso-tema flex flex-wrap items-center gap-3">
      <ProgresoMarca
        conEtiqueta
        estado={estado}
        temaTitulo={temaTitulo}
        onCiclar={() => ciclar(temaSlug)}
      />
      <span className="s-muted text-sm leading-relaxed">
        {labelEstado(estado)} en este dispositivo. Pulsa la marca para cambiar
        (pendiente → en progreso → completado).
      </span>
    </p>
  );
}