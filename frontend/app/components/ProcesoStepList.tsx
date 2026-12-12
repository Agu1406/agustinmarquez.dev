import type { ReactNode } from "react";

export type ProcesoPaso = {
  key: string;
  indexLabel: string;
  title: ReactNode;
  titleId?: string;
  text?: ReactNode;
  detail?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
};

type Props = {
  items: readonly ProcesoPaso[];
  olClassName?: string;
  /** Título del paso: `p` (proceso/home) o `h3` (servicios). */
  titleAs?: "p" | "h3";
  /** Si el párrafo `text` lleva `s-muted` (default true; /proceso lo desactiva). */
  mutedText?: boolean;
};

/**
 * Lista de pasos `s-proceso-list` con icono y CTA opcionales.
 *
 * @author Agu1406
 * @since 06/12/2026
 * @version 1.1.0
 */
export function ProcesoStepList({
  items,
  olClassName = "s-proceso-list mt-6",
  titleAs = "p",
  mutedText = true,
}: Props) {
  const TitleTag = titleAs;
  const titleClass =
    titleAs === "h3"
      ? "s-muted s-mono s-text-ui tracking-wider font-normal"
      : "s-muted s-mono s-text-ui tracking-wider";
  const textClass = mutedText
    ? "s-muted s-text-lead mt-2"
    : "s-text-lead mt-2";

  return (
    <ol className={olClassName}>
      {items.map((paso) => (
        <li key={paso.key} className="s-proceso-step">
          {paso.icon ?? null}
          <div className="s-proceso-step-body">
            <TitleTag id={paso.titleId} className={titleClass}>
              {paso.indexLabel} · {paso.title}
            </TitleTag>
            {paso.text != null ? (
              <p className={textClass}>{paso.text}</p>
            ) : null}
            {paso.detail != null ? (
              <p className="s-muted s-text-body mt-3">{paso.detail}</p>
            ) : null}
            {paso.action ?? null}
          </div>
        </li>
      ))}
    </ol>
  );
}
