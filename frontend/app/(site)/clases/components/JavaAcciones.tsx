import Link from "next/link";
import {
  ClaseAccionIcon,
  type ClaseAccionIconId,
} from "../../../components/ClaseAccionIcon";

type Accion = {
  icon: ClaseAccionIconId;
  title: string;
  text: string;
  href: string;
  label: string;
  primary?: boolean;
};

type Props = {
  acciones: readonly Accion[];
};

/**
 * Lista «Qué puedes hacer» en la ficha Java (SVG propios, sin cards).
 */
export function JavaAcciones({ acciones }: Props) {
  if (acciones.length === 0) return null;

  return (
    <section aria-labelledby="titulo-java-acciones">
      <h2
        id="titulo-java-acciones"
        className="s-muted s-mono text-sm uppercase tracking-wider"
      >
        Qué puedes hacer
      </h2>
      <ol className="s-proceso-list mt-6">
        {acciones.map((accion, index) => (
          <li key={accion.href} className="s-proceso-step">
            <ClaseAccionIcon icon={accion.icon} />
            <div className="s-proceso-step-body">
              <h3 className="s-muted s-mono text-sm tracking-wider font-normal">
                {String(index + 1).padStart(2, "0")} · {accion.title}
              </h3>
              <p className="s-muted mt-2 text-lg leading-relaxed">
                {accion.text}
              </p>
              <div className="s-cta-row mt-5">
                <Link
                  href={accion.href}
                  className={accion.primary ? "s-btn" : "s-btn-secondary"}
                >
                  {accion.label}
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
