import type { Metadata } from "next";
import { Breadcrumbs } from "../../../../components/Breadcrumbs";
import LineaTemporal from "./linea-temporal";

export const metadata: Metadata = {
  title: "Línea temporal · CIA",
  description:
    "La línea temporal de la luz escénica y cinematográfica (ACT01-01RA7).",
};

export default function LineaTemporalPage() {
  return (
    <div className="flex flex-col gap-12">
      <div>
        <Breadcrumbs
          items={[
            { label: "Animación 3D", href: "/animacion" },
            {
              label: "CIA",
              href: "/animacion/color-iluminacion-acabado",
            },
            { label: "Línea temporal" },
          ]}
        />
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
          La línea temporal de la luz escénica y cinematográfica
        </h1>
        <p className="s-muted mt-6 max-w-xl text-lg leading-relaxed">
          ACT01-01RA7. Color, Iluminación y Acabados 2D y 3D.
        </p>
      </div>

      <LineaTemporal />
    </div>
  );
}
