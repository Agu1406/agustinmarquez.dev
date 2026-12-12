import type { Metadata } from "next";
import { ContactCtaRow } from "../../../../components/ContactCtaRow";
import { HeroDiagonal } from "../../../../components/HeroDiagonal";
import { SiteAviso } from "../../../../components/SiteAviso";
import { SiteBand } from "../../../../components/SiteBand";
import { RESERVA_POLITICA, pathReserva } from "../../../../lib/clases";
import { buildPageMetadata } from "../../../../lib/seo";
import { CAL, HERO_IMAGES } from "../../../../lib/site";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export const metadata: Metadata = buildPageMetadata({
  title: "Reserva confirmada",
  description:
    "Tu clase ha quedado reservada. Revisa el correo de Cal.com con los detalles.",
  path: "/clases/reservar/ok",
  index: false,
  absoluteTitle: true,
});

function uno(
  valor: string | string[] | undefined,
): string | undefined {
  if (typeof valor === "string" && valor.trim()) return valor.trim();
  if (Array.isArray(valor) && typeof valor[0] === "string" && valor[0].trim()) {
    return valor[0].trim();
  }
  return undefined;
}

/** Fecha/hora legible en Europe/Madrid a partir de ISO UTC de Cal. */
function formatoMadrid(iso: string): string | undefined {
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) return undefined;
  return new Intl.DateTimeFormat("es-ES", {
    timeZone: CAL.timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(fecha);
}

export default async function ReservaOkPage({ searchParams }: Props) {
  const params = await searchParams;
  const nombre = uno(params.attendeeName) ?? uno(params.attendeeFirstName);
  const titulo = uno(params.title);
  const inicioIso = uno(params.startTime) ?? uno(params.attendeeStartTime);
  const cuando = inicioIso ? formatoMadrid(inicioIso) : undefined;
  const correo = uno(params.email);

  const lead = `${
    nombre ? `${nombre}, tu clase ha quedado anotada.` : "Tu clase ha quedado anotada."
  }${titulo ? ` (${titulo})` : ""} Cal.com te envía el detalle por correo${
    correo ? ` a ${correo}` : ""
  }.`;

  return (
    <div className="s-clases-home">
      <HeroDiagonal
        labelledBy="titulo-reserva-ok"
        image={HERO_IMAGES.reservar}
        variant="ficha"
        items={[
          { label: "Clases", href: "/clases" },
          { label: "Reservar", href: pathReserva() },
          { label: "Confirmada" },
        ]}
        title="Reserva confirmada"
        leads={[lead]}
        cta={
          <ContactCtaRow
            primaryHref="/clases"
            primaryLabel="Volver a clases"
            primaryInternal
          />
        }
      >
        {cuando ? (
          <p className="mt-4 s-text-lead">
            Cuando: <span className="font-semibold">{cuando}</span> (hora de
            Madrid).
          </p>
        ) : null}
      </HeroDiagonal>

      <SiteBand dark labelledBy="titulo-reserva-ok-aviso">
        <h2 id="titulo-reserva-ok-aviso" className="sr-only">
          Avisos tras reservar
        </h2>
        <SiteAviso variant="info" role="status">
          <p>{RESERVA_POLITICA.cancelar}</p>
          <p>{RESERVA_POLITICA.medianoche}</p>
          <p>{RESERVA_POLITICA.duracion}</p>
        </SiteAviso>
      </SiteBand>
    </div>
  );
}
