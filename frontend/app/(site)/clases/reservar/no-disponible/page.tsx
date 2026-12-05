import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "../../../../components/Breadcrumbs";
import { pathReserva } from "../../../../lib/clases";
import { buildPageMetadata } from "../../../../lib/seo";
import { SITE } from "../../../../lib/site";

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
      <section aria-labelledby="titulo-reserva-fallo" className="s-band">
        <div className="s-band-inner max-w-3xl">
          <Breadcrumbs
            className="s-mono"
            items={[
              { label: "Clases", href: "/clases" },
              { label: "Reservar", href: pathReserva() },
              { label: "No disponible" },
            ]}
          />
          <h1
            id="titulo-reserva-fallo"
            className="mt-4 text-4xl font-semibold leading-tight tracking-tight md:text-5xl"
          >
            No se pudo completar la reserva
          </h1>
          <p className="s-muted mt-6 text-lg leading-relaxed">
            Ese hueco puede haberlo pillado otra persona, o el formulario no
            terminó bien. Vuelve al calendario y elige otra hora libre.
          </p>
          <div className="s-cta-row mt-8">
            <Link href={pathReserva()} className="s-btn">
              Volver a reservar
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
