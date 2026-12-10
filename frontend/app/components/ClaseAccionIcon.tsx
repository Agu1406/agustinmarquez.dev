export type ClaseAccionIconId =
  | "apuntes"
  | "test"
  | "examen"
  | "practica"
  | "consulta"
  | "persona"
  | "seguimiento"
  | "live";

type Props = {
  icon: ClaseAccionIconId;
};

/**
 * Pictogramas propios 28 px para acciones de ficha (no Lucide).
 *
 * @author Agu1406
 * @since 04/12/2026
 * @version 1.0.0
 */
export function ClaseAccionIcon({ icon }: Props) {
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

  if (icon === "apuntes") {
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

  if (icon === "test") {
    return (
      <svg {...common}>
        <rect x="5" y="4" width="18" height="20" rx="2" />
        <path d="M9 10h2" />
        <path d="M14 10h5" />
        <path d="M9 14l1.5 1.5L13 12" />
        <path d="M14 15h5" />
        <path d="M9 20h10" />
      </svg>
    );
  }

  if (icon === "examen") {
    return (
      <svg {...common}>
        <rect x="5" y="3" width="18" height="22" rx="2" />
        <path d="M9 8h10" />
        <path d="M9 12h10" />
        <path d="M9 16h6" />
        <circle cx="19" cy="19" r="3.5" />
        <path d="M19 17.5v1.5l1 1" />
      </svg>
    );
  }

  if (icon === "consulta") {
    return (
      <svg {...common}>
        <path d="M6 7h16v11H10l-4 3v-3H6V7z" />
        <path d="M10 12h8" />
        <path d="M10 16h5" />
      </svg>
    );
  }

  if (icon === "persona") {
    return (
      <svg {...common}>
        <circle cx="14" cy="10" r="3.5" />
        <path d="M6 22c1.5-4 4.5-6 8-6s6.5 2 8 6" />
      </svg>
    );
  }

  if (icon === "seguimiento") {
    return (
      <svg {...common}>
        <path d="M5 19V9l9-5 9 5v10" />
        <path d="M14 14v8" />
        <path d="M9 22v-5h10v5" />
      </svg>
    );
  }

  if (icon === "live") {
    return (
      <svg {...common}>
        <circle cx="10" cy="12" r="3" />
        <circle cx="18" cy="12" r="3" />
        <path d="M13 12h2" />
        <path d="M7 18c1.2-2 2.8-3 3-3s1.8 1 3 3" />
        <path d="M15 18c1.2-2 2.8-3 3-3s1.8 1 3 3" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M9 8l-4 6 4 6" />
      <path d="M19 8l4 6-4 6" />
      <path d="M15 6l-2 16" />
    </svg>
  );
}
