import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  /** Sin `href` = página actual (o tramo no enlazable). */
  href?: string;
};

type Props = {
  items: readonly BreadcrumbItem[];
  className?: string;
};

/**
 * Migas de pan. Solo si hay ≥2 tramos. Página actual sin enlace + aria-current.
 *
 * @author Agu1406
 * @since 04/12/2026
 * @version 1.0.0
 */
export function Breadcrumbs({ items, className }: Props) {
  if (items.length < 2) return null;

  const classes = ["s-breadcrumbs", className].filter(Boolean).join(" ");

  return (
    <nav aria-label="Migas de pan" className={classes}>
      <ol className="s-breadcrumbs-list">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const showLink = Boolean(item.href) && !isLast;

          return (
            <li key={`${item.label}-${index}`} className="s-breadcrumbs-item">
              {index > 0 ? (
                <span className="s-breadcrumbs-sep" aria-hidden="true">
                  {" / "}
                </span>
              ) : null}
              {showLink ? (
                <Link href={item.href!} className="s-link">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
