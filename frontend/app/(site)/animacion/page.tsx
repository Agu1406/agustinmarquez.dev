import type { Metadata } from "next";
import { IndexedLinkList } from "../../components/IndexedLinkList";
import { PageIntro } from "../../components/PageIntro";
import { ASIGNATURAS, CICLO } from "../../lib/asignaturas";

export const metadata: Metadata = {
  title: "Animación 3D: asignaturas",
  description: `Trabajos y entregas del ciclo ${CICLO.nombre}.`,
};

export default function AnimacionIndex() {
  return (
    <div>
      <PageIntro
        eyebrow={CICLO.siglas}
        title={CICLO.nombre}
        leads={[
          "Cinco módulos del ciclo y el curso de Blender. Cada ficha es el índice de unidades, teoría, práctica y entregas.",
        ]}
      />

      <IndexedLinkList
        metaAccent
        olClassName="s-line mt-12 border-t"
        items={ASIGNATURAS.map((asignatura, index) => ({
          key: asignatura.slug,
          href: `/animacion/${asignatura.slug}`,
          indexLabel: String(index + 1).padStart(2, "0"),
          title: asignatura.nombre,
          subtitle: asignatura.descripcion,
          meta: asignatura.siglas ?? asignatura.tipo,
        }))}
      />
    </div>
  );
}
