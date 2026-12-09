"use client";

import { useEffect } from "react";
import { ProgresoMarca } from "./ProgresoMarca";
import { useProgresoTemario } from "./useProgresoTemario";

type Props = {
  asignaturaSlug: string;
  temaSlug: string;
  temaTitulo: string;
};

/**
 * Al abrir un apunte: pendiente → en progreso. Marca compacta en cabecera.
 */
export function ProgresoTemaEfecto({
  asignaturaSlug,
  temaSlug,
  temaTitulo,
}: Props) {
  const { estadoDe, ciclar, marcarVisitado, listo } =
    useProgresoTemario(asignaturaSlug);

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
