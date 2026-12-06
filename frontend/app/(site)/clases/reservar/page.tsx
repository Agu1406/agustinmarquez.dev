import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../../../components/PageIntro";
import { SiteBand } from "../../../components/SiteBand";
import {
  calLinkReserva,
  getClase,
  isFechaReserva,
  pathReserva,
  urlReserva,
} from "../../../lib/clases";
import { RESERVA_SEO, buildPageMetadata } from "../../../lib/seo";
import { AvisoRevisionNocturna } from "../components/AvisoRevisionNocturna";
import { CalBooker } from "../components/CalBooker";
import { DiasLibresAviso } from "../components/DiasLibresAviso";

type Props = {
  searchParams: Promise<{ asignatura?: string; date?: string }>;
};

export const metadata: Metadata = buildPageMetadata({
  title: RESERVA_SEO.title,
  description: RESERVA_SEO.description,
  path: "/clases/reservar",
  absoluteTitle: true,
});

export default async function ReservarPage({ searchParams }: Props) {
  const { asignatura: slug, date: dateRaw } = await searchParams;
  const clase = slug ? getClase(slug) : undefined;
  const materia = clase?.nombre ?? "programación";
  const calLink = calLinkReserva(clase);
  const fallback = urlReserva(clase);
  const selectedDate = isFechaReserva(dateRaw) ? dateRaw : undefined;

  return (
    <div className="s-clases-home">
      <SiteBand labelledBy="titulo-reservar">
        <PageIntro
          items={
            clase
              ? [
                  { label: "Clases", href: "/clases" },
                  {
                    label: clase.nombre,
                    href: `/clases/${clase.slug}`,
                  },
                  { label: "Reservar" },
                ]
              : [
                  { label: "Clases", href: "/clases" },
                  { label: "Reservar" },
                ]
          }
          titleId="titulo-reservar"
          title={
            clase
              ? `Reservar clase de ${clase.nombre}`
              : "Reservar clase de programación online"
          }
          leads={[
            `Elige día y hora para tu clase particular${
              clase ? ` de ${clase.nombre}` : " de programación"
            } online en Madrid. La reserva se confirma al terminar el formulario.`,
          ]}
        >
          {!clase && slug ? (
            <p role="status" className="s-muted mt-4 text-base">
              No hay una materia con el código «{slug}». Se usa la reserva
              general.{" "}
              <Link href={pathReserva()} className="s-link">
                Quitar el parámetro
              </Link>{" "}
              o vuelve al{" "}
              <Link href="/clases" className="s-link">
                catálogo
              </Link>
              .
            </p>
          ) : null}
        </PageIntro>
      </SiteBand>

      <SiteBand dark labelledBy="titulo-calendario">
        <h2
          id="titulo-calendario"
          className="s-muted s-mono text-sm uppercase tracking-wider"
        >
          Calendario
        </h2>
        <div className="mt-4">
          <DiasLibresAviso asignaturaSlug={clase?.slug} />
          <AvisoRevisionNocturna />
          <CalBooker
            calLink={calLink}
            urlFallback={fallback}
            materia={materia}
            asignaturaPrefill={clase?.nombre}
            selectedDate={selectedDate}
            autoStart
          />
        </div>
      </SiteBand>
    </div>
  );
}
