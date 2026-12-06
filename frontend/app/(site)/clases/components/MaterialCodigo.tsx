"use client";

import { JavaMonacoVista } from "./JavaMonacoVista";

type Props = {
  nombre: string;
  codigo: string;
};

/** Código .java del material con Monaco (editable + restaurar / copiar / descargar). */
export function MaterialCodigo({ nombre, codigo }: Props) {
  return (
    <figure className="s-code-fig s-monaco-vista-fig">
      <figcaption className="s-muted s-mono text-sm">{nombre}</figcaption>
      <JavaMonacoVista nombre={nombre} codigo={codigo} readOnly={false} />
    </figure>
  );
}
