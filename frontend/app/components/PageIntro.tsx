import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "./Breadcrumbs";

type Props = {
  /** Migas; si hay &lt;2 tramos, Breadcrumbs no renderiza. */
  items?: readonly BreadcrumbItem[];
  breadcrumbsClassName?: string;
  titleId?: string;
  title: ReactNode;
  /** Línea mono entre migas y el h1 (p. ej. EV · UT · nivel). */
  eyebrow?: ReactNode;
  /** Primer lead: text-lg; siguientes: text-base (p. ej. descripción del temario). */
  leads?: readonly ReactNode[];
  children?: ReactNode;
  className?: string;
};

/**
 * Cabecera de página: migas opcionales + h1 + leads muted.
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.0.0
 */
export function PageIntro({
  items,
  breadcrumbsClassName = "s-mono",
  titleId,
  title,
  eyebrow,
  leads,
  children,
  className,
}: Props) {
  const hasTop = Boolean(items?.length || eyebrow);
  return (
    <div className={className}>
      {items ? (
        <Breadcrumbs className={breadcrumbsClassName} items={items} />
      ) : null}
      {eyebrow ? (
        <p className="s-muted s-mono mt-4 text-sm">{eyebrow}</p>
      ) : null}
      <h1
        id={titleId}
        className={`${hasTop ? "mt-4 " : ""}text-4xl font-semibold leading-tight tracking-tight md:text-5xl`}
      >
        {title}
      </h1>
      {leads?.map((lead, index) => (
        <p
          key={index}
          className={
            index === 0
              ? "s-muted mt-6 max-w-xl text-lg leading-relaxed"
              : "s-muted mt-3 max-w-xl text-base leading-relaxed"
          }
        >
          {lead}
        </p>
      ))}
      {children}
    </div>
  );
}
