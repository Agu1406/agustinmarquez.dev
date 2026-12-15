import type { Metadata } from "next";

/** Temporal de clase: no indexar. */
export const metadata: Metadata = {
  title: "Clase PEC-2 Calidad | agustinmarquez.dev",
  description:
    "Guía paso a paso de la PEC-2 de Calidad del Software (ejemplo de clase, noindex).",
  robots: { index: false, follow: false },
};

export default function ClasePec2Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
