import type { HTMLAttributes, ReactNode } from "react";

type Props = {
  dark?: boolean;
  /** Columna interior: 5xl (64rem, default) o 3xl (48rem, prosa estrecha). */
  maxWidth?: "3xl" | "5xl";
  labelledBy?: string;
  id?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "id">;

/**
 * Franja full-bleed clara/oscura con contenedor interior.
 * Siempre `<section>` (landmark); el interior es `div.s-band-inner`.
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.1.0
 */
export function SiteBand({
  dark = false,
  maxWidth = "5xl",
  labelledBy,
  id,
  className,
  innerClassName,
  children,
  ...rest
}: Props) {
  const outer = ["s-band", dark ? "s-band-dark" : null, className]
    .filter(Boolean)
    .join(" ");
  const maxClass =
    maxWidth === "3xl" ? "s-band-inner--3xl" : "s-band-inner--5xl";
  const inner = ["s-band-inner", maxClass, innerClassName]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={outer}
      {...rest}
    >
      <div className={inner}>{children}</div>
    </section>
  );
}
