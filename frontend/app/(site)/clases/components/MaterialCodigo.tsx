"use client";

import { JavaMonacoVista } from "./JavaMonacoVista";
import { monacoLangFromNombre } from "./monacoLang";

type Props = {
  nombre: string;
  codigo: string;
  /** Si hay par resuelto, toggle en la barra del editor. */
  resuelto?: { nombre: string; codigo: string };
};

/**
 * Código del material con Monaco (editable + restaurar / copiar / descargar).
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.0.0
 */
export function MaterialCodigo({ nombre, codigo, resuelto }: Props) {
  return (
    <figure
      className="s-code-fig s-monaco-vista-fig"
      aria-label={nombre}
    >
      <JavaMonacoVista
        nombre={nombre}
        codigo={codigo}
        language={monacoLangFromNombre(nombre)}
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
