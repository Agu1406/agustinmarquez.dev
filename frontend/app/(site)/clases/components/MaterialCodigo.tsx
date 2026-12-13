"use client";

import { CodigoVista } from "./CodigoVista";
import { monacoLangFromNombre } from "./monacoLang";

type Props = {
  nombre: string;
  codigo: string;
  /** Si hay par resuelto, toggle en la barra del editor. */
  resuelto?: { nombre: string; codigo: string };
};

/**
 * Código estático del material (Shiki) con copiar, descargar y solución.
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.1.0
 */
export function MaterialCodigo({ nombre, codigo, resuelto }: Props) {
  return (
    <figure
      className="s-code-fig s-monaco-vista-fig"
      aria-label={nombre}
    >
      <CodigoVista
        nombre={nombre}
        codigo={codigo}
        language={monacoLangFromNombre(nombre)}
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
