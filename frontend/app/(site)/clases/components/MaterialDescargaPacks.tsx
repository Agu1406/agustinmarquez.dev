import type { MaterialPackId } from "../../../lib/teoria/material";

type Props = {
  asignaturaSlug: string;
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
 * Lead + botones de packs (teoría / ejercicios / prácticas).
 * Sin wrapper extra: hijos directos del panel (como el índice del hub).
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.0.0
 */
export function MaterialDescargaPacks({
  asignaturaSlug,
  temaSlug,
  temaTitulo,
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
      <p className="s-muted mt-3 text-sm leading-relaxed">
        Este tema aún no tiene ficheros para descargar.
      </p>
    );
  }

  return (
    <>
      <p className="s-muted mt-3 text-sm leading-relaxed">
        Puedes descargar gratis la teoría, los ejercicios y las prácticas de{" "}
        {temaTitulo}. Sin registro ni cuenta. Elige el pack que necesites.
      </p>
      <ul className="s-material-descarga-acciones">
        {botones.map((boton) => (
          <li key={boton.id}>
            <a
              className="s-btn"
              href={`/api/clases/${asignaturaSlug}/material/${temaSlug}/zip?packs=${boton.packs}`}
              download
            >
              {boton.etiqueta} ({boton.cantidad})
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
