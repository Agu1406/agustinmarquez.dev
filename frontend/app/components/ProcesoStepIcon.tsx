import type { ProcesoIconId } from "../lib/site";

type Props = {
  icon: ProcesoIconId;
};

/**
 * Pictogramas propios 28 px para el proceso de encargo (no Lucide).
 *
 * @author Agu1406
 * @since 01/12/2026
 * @version 1.0.0
 */
export function ProcesoStepIcon({ icon }: Props) {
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

  if (icon === "briefing") {
    return (
      <svg {...common}>
        <rect x="4" y="6" width="20" height="14" rx="2" />
        <path d="M4 10h20" />
        <path d="M8 14h8" />
      </svg>
    );
  }

  if (icon === "propuesta") {
    return (
      <svg {...common}>
        <path d="M8 4h9l5 5v13a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
        <path d="M17 4v5h5" />
        <path d="M10 14h8" />
        <path d="M10 18h6" />
      </svg>
    );
  }

  if (icon === "desarrollo") {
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
      <circle cx="14" cy="14" r="9" />
      <path d="M5 14h18" />
      <path d="M14 5c2.5 3 4 6.5 4 9s-1.5 6-4 9c-2.5-3-4-6.5-4-9s1.5-6 4-9z" />
    </svg>
  );
}
