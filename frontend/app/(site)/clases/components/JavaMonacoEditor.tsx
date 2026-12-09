"use client";

import { PracticaMonacoEditor } from "./PracticaMonacoEditor";

/** @deprecated Preferir PracticaMonacoEditor; se mantiene por compat. */
export function JavaMonacoEditor() {
  return <PracticaMonacoEditor asignaturaSlug="java" />;
}
