import Link from "next/link";
import { HomePanel } from "../../../components/HomePanel";

type Props = {
  nombre: string;
  slug: string;
  image: { src: string; alt: string; kind?: "photo" | "logo" | "type" | "shot" };
  lead: string;
  bullets: readonly string[];
  dark?: boolean;
};

/**
 * Bloque «Para quién» de una ficha con temario flagship (split texto | imagen).
 *
 * @author Agu1406
 * @since 09/12/2026
 * @version 1.1.0
 */
export function ClaseParaQuien({
  nombre,
  slug,
  image,
  lead,
  bullets,
  dark = false,
}: Props) {
  const headingId = `titulo-para-quien-${slug}`;
  return (
    <HomePanel bleed labelledBy={headingId} image={image} dark={dark}>
      <h2 id={headingId} className="s-band-heading">
        Para quién son las clases de {nombre}
      </h2>
      <p className="s-muted mt-3 max-w-xl s-text-lead">{lead}</p>
      <ul className="s-muted mt-4 max-w-xl list-disc space-y-2 pl-5 s-text-body">
        {bullets.map((item) => (
          <li key={item}>{item}</li>
        ))}
        <li>
          Reserva de hora en esta misma página o desde{" "}
          <Link
            href={`/clases/reservar?asignatura=${slug}`}
            className="s-link"
          >
            Reservar hora
          </Link>
          .
        </li>
      </ul>
    </HomePanel>
  );
}
