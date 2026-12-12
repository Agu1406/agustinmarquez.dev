import Link from "next/link";
import type { ReactNode } from "react";

export type IndexedLinkItem = {
  key: string;
  href?: string;
  indexLabel: string;
  title: ReactNode;
  subtitle?: ReactNode;
  meta?: ReactNode;
  /** Enlace externo (nueva pestaña). */
  external?: boolean;
};

type Props = {
  items: readonly IndexedLinkItem[];
  /** Cuarta columna con chevron (temario Java). */
  chevron?: boolean;
  /** Meta con `s-accent` (p. ej. índice animación). */
  metaAccent?: boolean;
  olClassName?: string;
};

function TemaChevron() {
  return (
    <svg
      className="s-tema-chevron"
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
    >
      <path d="M7 4l6 6-6 6" />
    </svg>
  );
}

/**
 * Lista numerada `s-line` con título, subtítulo y meta opcionales.
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.1.0
 */
export function IndexedLinkList({
  items,
  chevron = false,
  metaAccent = false,
  olClassName = "s-line mt-6 border-t",
}: Props) {
  const fila = [
    "group grid gap-2 py-6 md:gap-6",
    chevron
      ? "md:grid-cols-[3rem_1fr_auto_auto] md:items-center"
      : "md:grid-cols-[3rem_1fr_auto] md:items-baseline",
  ].join(" ");

  const tituloClase = (hasHref: boolean) =>
    hasHref
      ? "block s-text-subhead font-medium tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4"
      : "block s-text-subhead font-medium tracking-tight";

  const metaClass = metaAccent
    ? "s-accent s-mono s-text-ui"
    : "s-muted s-mono s-text-ui";

  return (
    <ol className={olClassName}>
      {items.map((item) => {
        const hasHref = Boolean(item.href);
        const middle = item.subtitle ? (
          <span>
            <span className={tituloClase(hasHref)}>{item.title}</span>
            <span className="s-muted s-text-body mt-1 block">
              {item.subtitle}
            </span>
          </span>
        ) : (
          <span className={tituloClase(hasHref)}>{item.title}</span>
        );

        const body = (
          <>
            <span className="s-muted s-mono s-text-ui">{item.indexLabel}</span>
            {middle}
            {item.meta != null ? (
              <span className={metaClass}>{item.meta}</span>
            ) : null}
            {chevron ? <TemaChevron /> : null}
            {item.external ? (
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            ) : null}
          </>
        );

        return (
          <li key={item.key} className="s-line border-b">
            {!item.href ? (
              <div className={fila}>{body}</div>
            ) : item.external ? (
              <a
                href={item.href}
                className={fila}
                target="_blank"
                rel="noopener noreferrer"
              >
                {body}
              </a>
            ) : (
              <Link href={item.href} className={fila}>
                {body}
              </Link>
            )}
          </li>
        );
      })}
    </ol>
  );
}
