import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndexedLinkList } from "../../../components/IndexedLinkList";
import { PageIntro } from "../../../components/PageIntro";
import {
  ASIGNATURAS,
  ETIQUETA_TIPO,
  abreEnNuevaPestana,
  getAsignatura,
  itemsPublicados,
} from "../../../lib/asignaturas";

type Props = { params: Promise<{ asignatura: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ASIGNATURAS.map((a) => ({ asignatura: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { asignatura } = await params;
  const data = getAsignatura(asignatura);
  if (!data) return {};
  const title = data.siglas ? `${data.siglas}. ${data.nombre}` : data.nombre;
  return { title, description: data.descripcion };
}

export default async function AsignaturaPage({ params }: Props) {
  const { asignatura: slug } = await params;
  const asignatura = getAsignatura(slug);
  if (!asignatura) notFound();

  return (
    <div className="flex flex-col gap-12">
      <PageIntro
        items={[
          { label: "Animación 3D", href: "/animacion" },
          { label: asignatura.tipo },
        ]}
        eyebrow={asignatura.siglas ?? undefined}
        title={asignatura.nombre}
        leads={[asignatura.descripcion]}
      />

      {asignatura.unidades.length > 0 ? (
        asignatura.unidades.map((unidad) => {
          const items = itemsPublicados(unidad);
          return (
            <section key={unidad.id} aria-labelledby={`unidad-${unidad.id}`}>
              <h2
                id={`unidad-${unidad.id}`}
                className="s-muted s-mono text-sm uppercase tracking-wider"
              >
                {unidad.titulo}
              </h2>
              {items.length > 0 ? (
                <IndexedLinkList
                  metaAccent
                  items={items.map((item, index) => ({
                    key: item.id,
                    href: item.href,
                    indexLabel: String(index + 1).padStart(2, "0"),
                    title: item.titulo,
                    meta: ETIQUETA_TIPO[item.tipo],
                    external: item.href ? abreEnNuevaPestana(item) : false,
                  }))}
                />
              ) : (
                <p className="s-muted mt-6">
                  Todavía no hay material publicado en esta unidad.
                </p>
              )}
            </section>
          );
        })
      ) : (
        <p className="s-muted">Todavía no hay entregas publicadas aquí.</p>
      )}
    </div>
  );
}
