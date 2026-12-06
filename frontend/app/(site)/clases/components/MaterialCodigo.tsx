"use client";

import { JavaMonacoVista } from "./JavaMonacoVista";

type Props = {
  nombre: string;
  codigo: string;
  /** Si hay par resuelto, toggle en la barra del editor. */
  resuelto?: { nombre: string; codigo: string };
};

/** Código .java del material con Monaco (editable + restaurar / copiar / descargar). */
export function MaterialCodigo({ nombre, codigo, resuelto }: Props) {
  return (
    <figure
      className="s-code-fig s-monaco-vista-fig"
      aria-label={nombre}
    >
      <JavaMonacoVista
        nombre={nombre}
        codigo={codigo}
        readOnly={false}
        alternativa={
          resuelto
            ? {
                nombre: resuelto.nombre,
                codigo: resuelto.codigo,
                etiqueta: "Solución",
              }
            : undefined
        }
      />
    </figure>
  );
}
