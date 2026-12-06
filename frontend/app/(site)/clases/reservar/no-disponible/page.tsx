import type { Metadata } from "next";
import { ContactCtaRow } from "../../../../components/ContactCtaRow";
import { PageIntro } from "../../../../components/PageIntro";
import { SiteBand } from "../../../../components/SiteBand";
import { pathReserva } from "../../../../lib/clases";
import { buildPageMetadata } from "../../../../lib/seo";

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
      <SiteBand labelledBy="titulo-reserva-fallo">
        <PageIntro
          items={[
            { label: "Clases", href: "/clases" },
            { label: "Reservar", href: pathReserva() },
            { label: "No disponible" },
          ]}
          titleId="titulo-reserva-fallo"
          title="No se pudo completar la reserva"
          leads={[
            "Ese hueco puede haberlo pillado otra persona, o el formulario no terminó bien. Vuelve al calendario y elige otra hora libre.",
          ]}
        >
          <ContactCtaRow
            className="mt-8"
            primaryHref={pathReserva()}
            primaryLabel="Volver a reservar"
            primaryInternal
          />
        </PageIntro>
      </SiteBand>
    </div>
  );
}
