import type { Metadata } from "next";
import Link from "next/link";
import { ContactCtaRow } from "../../../components/ContactCtaRow";
import { HeroDiagonal } from "../../../components/HeroDiagonal";
import { SiteBand } from "../../../components/SiteBand";
import {
  getClase,
  isFechaReserva,
  pathReserva,
} from "../../../lib/clases";
import { RESERVA_SEO, buildPageMetadata } from "../../../lib/seo";
import { HERO_IMAGES } from "../../../lib/site";
import { FichaReserva } from "../components/FichaReserva";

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
  const selectedDate = isFechaReserva(dateRaw) ? dateRaw : undefined;

  return (
    <div className="s-clases-home">
      <HeroDiagonal
        labelledBy="titulo-reservar"
        image={HERO_IMAGES.reservar}
        variant="ficha"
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
        cta={
          <ContactCtaRow
            primaryHref="/clases"
            primaryLabel="Ver materias"
            primaryInternal
          />
        }
      >
        {!clase && slug ? (
          <p role="status" className="s-muted mt-4 s-text-body">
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
      </HeroDiagonal>

      <SiteBand dark maxWidth="5xl" labelledBy="titulo-reserva-pagina">
        <FichaReserva
          clase={clase}
          contexto="pagina"
          selectedDate={selectedDate}
          headingId="titulo-reserva-pagina"
        />
      </SiteBand>
    </div>
  );
}
