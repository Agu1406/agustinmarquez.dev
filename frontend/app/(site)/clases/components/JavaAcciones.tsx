import Link from "next/link";
import {
  ClaseAccionIcon,
  type ClaseAccionIconId,
} from "../../../components/ClaseAccionIcon";
import { ProcesoStepList } from "../../../components/ProcesoStepList";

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
        Qué puedes hacer en estas clases de Java
      </h2>
      <ProcesoStepList
        titleAs="h3"
        items={acciones.map((accion, index) => ({
          key: accion.href,
          indexLabel: String(index + 1).padStart(2, "0"),
          title: accion.title,
          text: accion.text,
          icon: <ClaseAccionIcon icon={accion.icon} />,
          action: (
            <div className="s-cta-row mt-5">
              <Link
                href={accion.href}
                className={accion.primary ? "s-btn" : "s-btn-secondary"}
              >
                {accion.label}
              </Link>
            </div>
          ),
        }))}
      />
    </section>
  );
}
