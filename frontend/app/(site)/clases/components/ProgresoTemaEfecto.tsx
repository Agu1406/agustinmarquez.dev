"use client";

import { useEffect } from "react";
import { ProgresoMarca } from "./ProgresoMarca";
import { useProgresoTemario } from "./useProgresoTemario";

type Props = {
  temaSlug: string;
  temaTitulo: string;
};

/**
 * Al abrir un apunte Java: pendiente → en progreso. Marca compacta en cabecera.
 */
export function ProgresoTemaEfecto({ temaSlug, temaTitulo }: Props) {
  const { estadoDe, ciclar, marcarVisitado, listo } = useProgresoTemario();

  useEffect(() => {
    if (!listo) return;
    marcarVisitado(temaSlug);
  }, [listo, temaSlug, marcarVisitado]);

  const estado = estadoDe(temaSlug);

  return (
    <ProgresoMarca
      conEtiqueta
      estado={estado}
      temaTitulo={temaTitulo}
      onCiclar={() => ciclar(temaSlug)}
    />
  );
}
