import type { ReactNode } from "react";

type Props = {
  variant?: "default" | "info" | "warn";
  titleId?: string;
  title?: ReactNode;
  className?: string;
  role?: "status";
  /** Override de aria-labelledby; por defecto usa titleId si hay título. */
  labelledBy?: string;
  children: ReactNode;
};

/**
 * Callout `s-aviso` (default / info / warn) con título opcional.
 */
export function SiteAviso({
  variant = "default",
  titleId,
  title,
  className,
  role,
  labelledBy,
  children,
}: Props) {
  const variantClass =
    variant === "info"
      ? "s-aviso--info"
      : variant === "warn"
        ? "s-aviso--warn"
        : null;
  const classes = ["s-aviso", variantClass, className].filter(Boolean).join(" ");
  const ariaLabelledBy = labelledBy ?? (title && titleId ? titleId : undefined);

  return (
    <aside
      className={classes}
      role={role}
      aria-labelledby={ariaLabelledBy}
    >
      {title != null ? (
        <p id={titleId} className="s-aviso-titulo">
          {title}
        </p>
      ) : null}
      {children}
    </aside>
  );
}
