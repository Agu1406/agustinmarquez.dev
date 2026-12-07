import type { MaterialPackId } from "../../../lib/teoria/materialJava";

type Props = {
  temaSlug: string;
  temaTitulo: string;
  /** P. ej. «UT1 · Elementos de un programa». */
  contextoUnidad?: string;
  conteos: Record<MaterialPackId, number>;
};

type BotonPack = {
  id: string;
  etiqueta: string;
  packs: string;
  cantidad: number;
};

/**
 * Tres descargas: teoría, ejercicios (pendientes + resueltos) y prácticas.
 */
export function MaterialDescargaPacks({
  temaSlug,
  temaTitulo,
  contextoUnidad,
  conteos,
}: Props) {
  const nEjercicios = conteos.pendientes + conteos.resueltos;
  const botones: BotonPack[] = [
    {
      id: "teoria",
      etiqueta: "Teoría",
      packs: "teoria",
      cantidad: conteos.teoria,
    },
    {
      id: "ejercicios",
      etiqueta: "Ejercicios",
      packs:
        [
          conteos.pendientes > 0 ? "pendientes" : null,
          conteos.resueltos > 0 ? "resueltos" : null,
        ]
          .filter(Boolean)
          .join(",") || "pendientes",
      cantidad: nEjercicios,
    },
    {
      id: "practicas",
      etiqueta: "Prácticas",
      packs: "practicas",
      cantidad: conteos.practicas,
    },
  ].filter((b) => b.cantidad > 0);

  if (botones.length === 0) {
    return (
      <p className="s-muted text-sm leading-relaxed s-tema-material-lead">
        Este tema aún no tiene ficheros para descargar.
      </p>
    );
  }

  const contexto = contextoUnidad ? ` (${contextoUnidad})` : "";

  return (
    <div className="s-material-descarga">
      <p className="s-muted text-sm leading-relaxed s-tema-material-lead">
        Puedes descargar gratuitamente la teoría, los ejercicios y las prácticas
        de {temaTitulo}
        {contexto}. Sin registro ni cuenta.
      </p>
      <ul className="s-material-descarga-acciones mt-5">
        {botones.map((boton) => (
          <li key={boton.id}>
            <a
              className="s-btn s-btn-secondary"
              href={`/api/clases/java/material/${temaSlug}/zip?packs=${boton.packs}`}
              download
            >
              {boton.etiqueta} ({boton.cantidad})
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
