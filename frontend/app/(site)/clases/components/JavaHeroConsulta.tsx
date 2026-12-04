import Link from "next/link";
import { ConsultaForm } from "../../../components/ConsultaForm";
import { JAVA_HERO_IMAGE, type Clase } from "../../../lib/clases";

type Props = {
  clase: Clase;
};

/**
 * Hero Java: solo imagen + bienvenida + form (oculto bajo md).
 */
export function JavaHeroConsulta({ clase }: Props) {
  return (
    <div className="s-java-hero">
      <div className="s-java-hero-media">
        {/* WebP local: img evita configuración extra de next/image. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="s-java-hero-img"
          src={JAVA_HERO_IMAGE.src}
          alt={JAVA_HERO_IMAGE.alt}
          width={JAVA_HERO_IMAGE.width}
          height={JAVA_HERO_IMAGE.height}
        />
        <div className="s-java-hero-copy">
          <p className="s-java-hero-crumb text-sm">
            <Link href="/clases" className="s-java-hero-link">
              Clases
            </Link>
            <span aria-hidden="true"> / </span>
            <span>{clase.grupo}</span>
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            Clases de {clase.nombre} online en Madrid
          </h1>
          <p className="s-java-hero-lead mt-6 max-w-xl text-lg leading-relaxed">
            {clase.descripcion}
          </p>
        </div>
      </div>
      <div className="s-java-hero-form">
        <ConsultaForm idPrefix="java-hero" asignatura="java" />
      </div>
    </div>
  );
}
