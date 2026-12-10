"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import Link from "next/link";
import { useEffect, useId, useMemo, useState } from "react";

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
 *    * Si true, monta el embed al cargar (p. ej. /clases/reservar).
   * Si false, espera un clic (fichas).
   */
  autoStart?: boolean;
  /** Día preseleccionado YYYY-MM-DD (días libres accionables). */
  selectedDate?: string;
  /**   * Si true, omite el párrafo legal/instrucciones (p. ej. ya van en FichaReserva). */
  hideIntro?: boolean;
};

/**
 * Booker Cal.com inline (month_view, dark). El script de terceros solo se
 * pide al iniciar (autoStart o clic en «Mostrar calendario»).
 *
 * @author Agu1406
 * @since 29/11/2026
 * @version 1.0.0
 */
export function CalBooker({
  calLink,
  urlFallback,
  materia,
  asignaturaPrefill,
  autoStart = false,
  selectedDate,
  hideIntro = false,
}: Props) {
  const ns = useId().replace(/:/g, "");
  const [mostrarManual, setMostrar] = useState(autoStart || Boolean(selectedDate));
  const mostrar = mostrarManual || Boolean(selectedDate);

  useEffect(() => {
    if (!mostrar) return;
    let cancelled = false;
    // Cal «Redirect on booking» es de plan Team (403 en personal). En embed
    // navegamos nosotros a /clases/reservar/ok con los datos del evento.
    const onBookingOk = (e: {
      detail?: {
        data?: {
          uid?: string;
          title?: string;
          startTime?: string;
          endTime?: string;
        };
      };
    }) => {
      const data = e.detail?.data ?? {};
      const params = new URLSearchParams();
      if (data.uid) params.set("uid", data.uid);
      if (data.title) params.set("title", data.title);
      if (data.startTime) params.set("startTime", data.startTime);
      if (data.endTime) params.set("endTime", data.endTime);
      const q = params.toString();
      window.location.assign(
        q ? `/clases/reservar/ok?${q}` : "/clases/reservar/ok",
      );
    };
    (async () => {
      const cal = await getCalApi({ namespace: ns });
      if (cancelled) return;
      cal("ui", {
        theme: "dark",
        hideEventTypeDetails: false,
        layout: "month_view",
      });
      cal("on", {
        action: "bookingSuccessfulV2",
        callback: onBookingOk,
      });
    })();
    return () => {
      cancelled = true;
      void getCalApi({ namespace: ns }).then((cal) => {
        cal("off", {
          action: "bookingSuccessfulV2",
          callback: onBookingOk,
        });
      });
    };
  }, [mostrar, ns, selectedDate]);

  const month = useMemo(() => {
    if (!selectedDate || !/^\d{4}-\d{2}-\d{2}$/.test(selectedDate)) return undefined;
    return selectedDate.slice(0, 7);
  }, [selectedDate]);

  const config: Record<string, string> = {
    layout: "month_view",
    theme: "dark",
  };
  if (asignaturaPrefill) {
    config.asignatura = asignaturaPrefill;
  }
  if (selectedDate) {
    config.date = selectedDate;
  }
  if (month) {
    config.month = month;
  }

  const calLinkWithDate = useMemo(() => {
    if (!selectedDate) return calLink;
    const sep = calLink.includes("?") ? "&" : "?";
    let link = `${calLink}${sep}date=${encodeURIComponent(selectedDate)}`;
    if (month) link += `&month=${encodeURIComponent(month)}`;
    return link;
  }, [calLink, selectedDate, month]);

  const fallbackWithDate = useMemo(() => {
    if (!selectedDate) return urlFallback;
    const sep = urlFallback.includes("?") ? "&" : "?";
    return `${urlFallback}${sep}date=${encodeURIComponent(selectedDate)}`;
  }, [urlFallback, selectedDate]);

  return (
    <div id="calendario">
      {!hideIntro ? (
        <p className="s-muted max-w-xl">
          Marca un día libre en el calendario, elige la hora y deja tu nombre (o
          seudónimo) y tu correo: así sé de quién es la reserva. El calendario
          lo gestiona Cal.com; al usarlo se aplican su tratamiento de datos y
          las{" "}
          <Link href="/privacidad" className="s-link">
            políticas de privacidad
          </Link>{" "}
          y{" "}
          <Link href="/cookies" className="s-link">
            cookies
          </Link>{" "}
          de esta web. Si eres menor, reserva tu madre, tu padre o tu tutor.
        </p>
      ) : null}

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
              key={`${calLinkWithDate}-${selectedDate ?? "none"}`}
              namespace={ns}
              calLink={calLinkWithDate}
              config={config}
              style={{ width: "100%", height: "100%", overflow: "scroll" }}
            />
          </div>
          <p className="mt-4">
            <a
              href={fallbackWithDate}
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
          <a href={fallbackWithDate} className="s-btn">
            Reservar en Cal.com
          </a>
        </p>
      </noscript>
    </div>
  );
}
