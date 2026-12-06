import type { HTMLAttributes, ReactNode } from "react";

type Props = {
  dark?: boolean;
  maxWidth?: "3xl" | "5xl";
  as?: "section" | "div";
  labelledBy?: string;
  id?: string;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
} & Omit<HTMLAttributes<HTMLElement>, "children" | "className" | "id">;

/**
 * Franja full-bleed clara/oscura con contenedor interior.
 */
export function SiteBand({
  dark = false,
  maxWidth = "3xl",
  as: Tag = "section",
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
  const maxClass = maxWidth === "5xl" ? "max-w-5xl" : "max-w-3xl";
  const inner = ["s-band-inner", maxClass, innerClassName]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={outer}
      {...rest}
    >
      <div className={inner}>{children}</div>
    </Tag>
  );
}
