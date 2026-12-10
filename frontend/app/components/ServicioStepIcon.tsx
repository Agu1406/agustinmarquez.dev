import type { ServicioIconId } from "../lib/site";

type Props = {
  icon: ServicioIconId;
};

/**
 * Pictogramas propios 28 px para la franja Servicios (no Lucide).
 *
 * @author Agu1406
 * @since 01/12/2026
 * @version 1.0.0
 */
export function ServicioStepIcon({ icon }: Props) {
  const common = {
    className: "s-proceso-icon",
    width: 28,
    height: 28,
    viewBox: "0 0 28 28",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    focusable: false as const,
  };

  if (icon === "webs") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="22" height="16" rx="2" />
        <path d="M3 9h22" />
        <path d="M7 13h6" />
        <path d="M7 17h10" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="6" y="4" width="16" height="20" rx="2" />
      <path d="M10 4v20" />
      <path d="M14 9h5" />
      <path d="M14 13h5" />
      <path d="M14 17h4" />
    </svg>
  );
}
