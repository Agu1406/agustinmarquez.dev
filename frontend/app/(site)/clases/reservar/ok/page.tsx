import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "../../../../components/Breadcrumbs";
import { RESERVA_POLITICA, pathReserva } from "../../../../lib/clases";
import { buildPageMetadata } from "../../../../lib/seo";
import { CAL, SITE } from "../../../../lib/site";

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

  return (
    <div className="s-clases-home">
      <section aria-labelledby="titulo-reserva-ok" className="s-band">
        <div className="s-band-inner max-w-3xl">
          <Breadcrumbs
            className="s-mono"
            items={[
              { label: "Clases", href: "/clases" },
              { label: "Reservar", href: pathReserva() },
              { label: "Confirmada" },
            ]}
          />
          <h1
            id="titulo-reserva-ok"
            className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl"
          >
            Reserva confirmada
          </h1>
          <p className="s-muted mt-6 text-lg leading-relaxed">
            {nombre
              ? `${nombre}, tu clase ha quedado anotada.`
              : "Tu clase ha quedado anotada."}
            {titulo ? ` (${titulo})` : ""}{" "}
            Cal.com te envía el detalle por correo
            {correo ? ` a ${correo}` : ""}.
          </p>
          {cuando ? (
            <p className="mt-4 text-lg leading-relaxed">
              Cuando: <span className="font-semibold">{cuando}</span> (hora de
              Madrid).
            </p>
          ) : null}
        </div>
      </section>

      <section
        aria-labelledby="titulo-reserva-ok-aviso"
        className="s-band s-band-dark"
      >
        <div className="s-band-inner max-w-3xl">
          <h2 id="titulo-reserva-ok-aviso" className="sr-only">
            Avisos tras reservar
          </h2>
          <aside className="s-aviso s-aviso--info" role="status">
            <p>{RESERVA_POLITICA.medianoche}</p>
            <p>{RESERVA_POLITICA.duracion}</p>
          </aside>
          <div className="s-cta-row mt-8">
            <Link href="/clases" className="s-btn">
              Volver a clases
            </Link>
            <a
              href={SITE.whatsappUrl}
              className="s-btn-secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
              <span className="sr-only">
                {" "}
                ({SITE.phoneDisplay}, se abre en una pestaña nueva)
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
