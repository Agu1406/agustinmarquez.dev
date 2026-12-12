import type { ServicioIconId } from "../lib/site";

type Props = {
  icon: ServicioIconId;
};

/**
 * Pictogramas propios 28 px para Servicios (no Lucide).
 *
 * @author Agu1406
 * @since 01/12/2026
 * @version 1.1.0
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

  if (icon === "grafico") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="20" height="20" rx="2" />
        <circle cx="10" cy="10" r="2" />
        <path d="M4 18l5-5 4 4 7-8" />
      </svg>
    );
  }

  if (icon === "redes") {
    return (
      <svg {...common}>
        <circle cx="8" cy="8" r="3" />
        <circle cx="20" cy="8" r="3" />
        <circle cx="14" cy="20" r="3" />
        <path d="M10.5 9.5l3 8M17.5 9.5l-3 8M11 8h6" />
      </svg>
    );
  }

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

  if (icon === "apps") {
    return (
      <svg {...common}>
        <rect x="5" y="3" width="18" height="22" rx="2" />
        <path d="M11 6h6" />
        <rect x="9" y="10" width="4" height="4" rx="0.5" />
        <rect x="15" y="10" width="4" height="4" rx="0.5" />
        <rect x="9" y="16" width="4" height="4" rx="0.5" />
        <rect x="15" y="16" width="4" height="4" rx="0.5" />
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
