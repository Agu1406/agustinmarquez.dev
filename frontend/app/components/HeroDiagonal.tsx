import Image from "next/image";
import type { ReactNode } from "react";
import { PageIntro } from "./PageIntro";
import type { BreadcrumbItem } from "./Breadcrumbs";

type HeroImage = {
  src: string;
  alt: string;
};

type Props = {
  labelledBy: string;
  image: HeroImage;
  /** `ficha`: velo/links AA en móvil (clases, proceso, contacto, reservar). */
  variant?: "default" | "ficha";
  items?: readonly BreadcrumbItem[];
  title: ReactNode;
  leads?: readonly ReactNode[];
  eyebrow?: ReactNode;
  /** Fila de botones bajo el lead (obligatoria). */
  cta: ReactNode;
  /** Extra entre leads y CTA (NAP geo, avisos). */
  children?: ReactNode;
  /** Debajo de los botones (p. ej. lista de contacto copiable). */
  afterCta?: ReactNode;
  priority?: boolean;
  /** Atributos extra del bloque media (p. ej. data-home en portada). */
  mediaAttrs?: Record<string, string>;
};

/**
 * Intro a sangre de landings: desktop split diagonal copy|imagen;
 * móvil foto + velo. Copy tipado (PageIntro) + CTA contextual.
 *
 * @author Agu1406
 * @since 08/12/2026
 * @version 1.0.0
 */
export function HeroDiagonal({
  labelledBy,
  image,
  variant = "default",
  items,
  title,
  leads,
  eyebrow,
  cta,
  children,
  afterCta,
  priority = true,
  mediaAttrs,
}: Props) {
  const root = [
    "s-hero-diagonal",
    variant === "ficha" ? "s-hero-diagonal--ficha" : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section aria-labelledby={labelledBy} className="s-band">
      <div className={root}>
        <div className="s-hero-diagonal__copy">
          <PageIntro
            className="s-hero-intro"
            items={items}
            titleId={labelledBy}
            title={title}
            leads={leads}
            eyebrow={eyebrow}
          />
          {children}
          <div className="mt-8">{cta}</div>
          {afterCta}
        </div>
        <div className="s-hero-diagonal__media" {...mediaAttrs}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority={priority}
            fetchPriority={priority ? "high" : "auto"}
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
