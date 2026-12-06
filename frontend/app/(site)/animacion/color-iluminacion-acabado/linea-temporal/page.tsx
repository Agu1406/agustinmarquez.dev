import type { Metadata } from "next";
import { PageIntro } from "../../../../components/PageIntro";
import LineaTemporal from "./linea-temporal";

export const metadata: Metadata = {
  title: "Línea temporal · CIA",
  description:
    "La línea temporal de la luz escénica y cinematográfica (ACT01-01RA7).",
};

export default function LineaTemporalPage() {
  return (
    <div className="flex flex-col gap-12">
      <PageIntro
        items={[
          { label: "Animación 3D", href: "/animacion" },
          {
            label: "CIA",
            href: "/animacion/color-iluminacion-acabado",
          },
          { label: "Línea temporal" },
        ]}
        title="La línea temporal de la luz escénica y cinematográfica"
        leads={["ACT01-01RA7. Color, Iluminación y Acabados 2D y 3D."]}
      />

      <LineaTemporal />
    </div>
  );
}
