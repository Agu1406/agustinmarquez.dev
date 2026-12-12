import type { ReactNode } from "react";

type Props = {
  variant?: "default" | "info" | "warn";
  /** Diálogo con marco y barra de título (p. ej. Cómo reservar). */
  chrome?: "ventana";
  titleId?: string;
  title?: ReactNode;
  /** `h2` cuando el aviso es el título de franja (p. ej. consulta). */
  titleAs?: "p" | "h2";
  className?: string;
  role?: "status";
  /** Override de aria-labelledby; por defecto usa titleId si hay título. */
  labelledBy?: string;
  children: ReactNode;
};

/**
 * Callout `s-aviso` (default / info / warn) con título opcional.
 * `chrome="ventana"`: marco acento + barra de título.
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.1.0
 */
export function SiteAviso({
  variant = "default",
  chrome,
  titleId,
  title,
  titleAs = "p",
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
  const chromeClass = chrome === "ventana" ? "s-aviso--ventana" : null;
  const classes = ["s-aviso", variantClass, chromeClass, className]
    .filter(Boolean)
    .join(" ");
  const ariaLabelledBy = labelledBy ?? (title && titleId ? titleId : undefined);

  const body =
    chrome === "ventana" ? (
      <div className="s-aviso-cuerpo">{children}</div>
    ) : (
      children
    );

  const TitleTag = titleAs === "h2" ? "h2" : "p";

  return (
    <aside
      className={classes}
      role={role}
      aria-labelledby={ariaLabelledBy}
    >
      {title != null ? (
        <TitleTag id={titleId} className="s-aviso-titulo">
          {title}
        </TitleTag>
      ) : null}
      {body}
    </aside>
  );
}
