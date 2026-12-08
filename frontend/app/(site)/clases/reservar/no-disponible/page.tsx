import type { Metadata } from "next";
import { ContactCtaRow } from "../../../../components/ContactCtaRow";
import { HeroDiagonal } from "../../../../components/HeroDiagonal";
import { pathReserva } from "../../../../lib/clases";
import { buildPageMetadata } from "../../../../lib/seo";
import { HERO_IMAGES } from "../../../../lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "No se pudo completar la reserva",
  description:
    "Ese hueco ya no está libre o la reserva no se pudo completar. Elige otra hora en el calendario.",
  path: "/clases/reservar/no-disponible",
  index: false,
  absoluteTitle: true,
});

export default function ReservaNoDisponiblePage() {
  return (
    <div className="s-clases-home">
      <HeroDiagonal
        labelledBy="titulo-reserva-fallo"
        image={HERO_IMAGES.reservar}
        variant="ficha"
        items={[
          { label: "Clases", href: "/clases" },
          { label: "Reservar", href: pathReserva() },
          { label: "No disponible" },
        ]}
        title="No se pudo completar la reserva"
        leads={[
          "Ese hueco puede haberlo pillado otra persona, o el formulario no terminó bien. Vuelve al calendario y elige otra hora libre.",
        ]}
        cta={
          <ContactCtaRow
            primaryHref={pathReserva()}
            primaryLabel="Volver a reservar"
            primaryInternal
          />
        }
      />
    </div>
  );
}
