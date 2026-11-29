"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import Link from "next/link";
import { useEffect, useId, useState } from "react";

type Props = {
  /** Ruta Cal.com sin dominio, p. ej. usuario/clase. */
  calLink: string;
  /** URL absoluta de fallback (Abrir en Cal.com / sin JS). */
  urlFallback: string;
  /** Nombre de materia o «clase» para títulos accesibles. */
  materia: string;
  /** Prefill del campo asignatura en Cal.com, si aplica. */
  asignaturaPrefill?: string;
  /**
   * Si true, monta el embed al cargar (p. ej. /clases/reservar).
   * Si false, espera un clic (fichas).
   */
  autoStart?: boolean;
};

/**
 * Booker Cal.com inline (month_view, dark). El script de terceros solo se
 * pide al iniciar (autoStart o clic en «Mostrar calendario»).
 */
export function CalBooker({
  calLink,
  urlFallback,
  materia,
  asignaturaPrefill,
  autoStart = false,
}: Props) {
  const ns = useId().replace(/:/g, "");
  const [mostrar, setMostrar] = useState(autoStart);

  useEffect(() => {
    if (!mostrar) return;
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace: ns });
      if (cancelled) return;
      cal("ui", {
        theme: "dark",
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [mostrar, ns]);

  const config: Record<string, string> = {
    layout: "month_view",
    theme: "dark",
  };
  if (asignaturaPrefill) {
    config.asignatura = asignaturaPrefill;
  }

  return (
    <div>
      <p className="s-muted max-w-xl">
        Elige día y hora en el calendario (vista mensual: solo puedes pulsar
        los días con hueco). Al mostrar el calendario se carga Cal.com, un
        servicio de terceros que recibe tu nombre, tu correo y las notas de la
        reserva. Consulta la{" "}
        <Link href="/privacidad" className="s-link">
          política de privacidad
        </Link>{" "}
        y la{" "}
        <Link href="/cookies" className="s-link">
          de cookies
        </Link>
        . Si eres menor de edad, la reserva la hace tu madre, tu padre o tu
        tutor.
      </p>

      {!mostrar && (
        <p className="mt-6">
          <button
            type="button"
            className="s-btn"
            onClick={() => setMostrar(true)}
          >
            Mostrar calendario
            <span className="sr-only"> de reserva de {materia}</span>
          </button>
        </p>
      )}

      {mostrar && (
        <div className="mt-6">
          <div
            className="s-cal-booker s-line w-full overflow-hidden border"
            title={`Calendario de reservas de ${materia}`}
          >
            <Cal
              namespace={ns}
              calLink={calLink}
              config={config}
              style={{ width: "100%", height: "100%", overflow: "scroll" }}
            />
          </div>
          <p className="mt-4">
            <a
              href={urlFallback}
              className="s-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir en Cal.com
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
        </div>
      )}

      <noscript>
        <p className="mt-6">
          <a href={urlFallback} className="s-btn">
            Reservar en Cal.com
          </a>
        </p>
      </noscript>
    </div>
  );
}
