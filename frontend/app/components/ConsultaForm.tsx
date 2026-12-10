"use client";

import Link from "next/link";
import {
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { SITE } from "../lib/site";

const MAX_BYTES = 3 * 1024 * 1024;

type Props = {
  /** Prefijo único de ids (hero vs pie). */
  idPrefix: string;
  asignatura?: string;
  className?: string;
  headingId?: string;
  title?: string;
};

/**
 * Formulario de contacto: mensaje + PDF/ZIP opcional (máx. 3 MB).
 *
 * @author Agu1406
 * @since 04/12/2026
 * @version 1.0.0
 */
export function ConsultaForm({
  idPrefix,
  asignatura = "java",
  className = "",
  headingId,
  title = "Formulario de contacto",
}: Props) {
  const reactId = useId();
  const prefix = `${idPrefix}-${reactId.replace(/:/g, "")}`;
  const fileRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  function clearFile() {
    if (fileRef.current) {
      fileRef.current.value = "";
    }
    setFileName("");
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      setFileName("");
      return;
    }
    if (file.size > MAX_BYTES) {
      clearFile();
      setStatus("error");
      setMessage("El adjunto supera 3 MB. Comprime el PDF o ZIP.");
      return;
    }
    setFileName(file.name);
    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const feedback = form.querySelector(
      "[data-consulta-feedback]",
    ) as HTMLElement | null;
    const privacy = form.elements.namedItem(
      "privacyConsent",
    ) as HTMLInputElement | null;
    if (!privacy?.checked) {
      setStatus("error");
      setMessage(
        "Debes aceptar la política de privacidad y declarar que tienes 14 años o más.",
      );
      feedback?.focus();
      return;
    }

    const file = fileRef.current?.files?.[0];
    if (file && file.size > MAX_BYTES) {
      setStatus("error");
      setMessage("El adjunto supera 3 MB. Comprime el PDF o ZIP.");
      feedback?.focus();
      return;
    }

    setStatus("sending");
    setMessage("Enviando…");
    const body = new FormData(form);

    try {
      const res = await fetch("/api/consulta", {
        method: "POST",
        body,
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
      };
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(
          data.message ||
            "No se pudo enviar. Usa WhatsApp o reserva una clase.",
        );
        feedback?.focus();
        return;
      }
      setStatus("ok");
      setMessage("Mensaje enviado. Te responderé por correo.");
      form.reset();
      clearFile();
      feedback?.focus();
    } catch {
      setStatus("error");
      setMessage("No se pudo enviar. Usa WhatsApp o reserva una clase.");
      feedback?.focus();
    }
  }

  const rootClass = ["s-consulta-form", className].filter(Boolean).join(" ");
  const adjuntoLabelId = `${prefix}-adjunto-label`;
  const adjuntoStatusId = `${prefix}-adjunto-status`;

  return (
    <form className={rootClass} onSubmit={onSubmit} noValidate>
      {headingId ? (
        <h2 id={headingId} className="s-band-heading">
          {title}
        </h2>
      ) : (
        <p className="s-band-heading">{title}</p>
      )}
      <p className="s-muted s-consulta-lead">
        Escríbeme sin urgencia para aclarar dudas, revisar temario, responder
        preguntas o pedir información general. Si lo prefieres, también puedes
        usar{" "}
        <a href={SITE.whatsappUrl} className="s-link">
          WhatsApp
        </a>{" "}
        o{" "}
        <Link href="/clases/reservar" className="s-link">
          reservar clase
        </Link>
        .
      </p>

      <input type="hidden" name="asignatura" value={asignatura} />
      <p className="s-consulta-honeypot" aria-hidden="true">
        <label htmlFor={`${prefix}-website`}>
          Sitio web
          <input
            id={`${prefix}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </p>

      <div className="s-consulta-fields mt-8">
        <div className="s-consulta-row">
          <label className="s-consulta-label" htmlFor={`${prefix}-nombre`}>
            Nombre o seudónimo (opcional)
            <input
              id={`${prefix}-nombre`}
              name="nombre"
              type="text"
              autoComplete="nickname"
              className="s-consulta-input"
            />
          </label>
          <label className="s-consulta-label" htmlFor={`${prefix}-email`}>
            Correo
            <input
              id={`${prefix}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              className="s-consulta-input"
            />
          </label>
        </div>

        <label className="s-consulta-label" htmlFor={`${prefix}-mensaje`}>
          Mensaje
          <textarea
            id={`${prefix}-mensaje`}
            name="mensaje"
            required
            rows={5}
            className="s-consulta-input s-consulta-textarea"
          />
        </label>

        <div className="s-consulta-file-field">
          <p className="s-consulta-label" id={adjuntoLabelId}>
            Adjunto (opcional)
          </p>
          <input
            ref={fileRef}
            id={`${prefix}-adjunto`}
            name="adjunto"
            type="file"
            accept=".pdf,.zip,application/pdf,application/zip"
            className="sr-only"
            aria-labelledby={adjuntoLabelId}
            aria-describedby={adjuntoStatusId}
            onChange={onFileChange}
          />
          <div className="s-consulta-file-row">
            <button
              type="button"
              className="s-btn-secondary"
              onClick={() => fileRef.current?.click()}
            >
              Adjuntar PDF o ZIP
            </button>
            {fileName ? (
              <button type="button" className="s-link" onClick={clearFile}>
                Quitar
              </button>
            ) : null}
            <p
              id={adjuntoStatusId}
              className="s-muted s-consulta-file-status"
              aria-live="polite"
            >
              {fileName
                ? fileName
                : "Ningún archivo · PDF o ZIP · máx. 3 MB"}
            </p>
          </div>
        </div>

        <div className="s-consulta-acciones">
          <label className="s-consulta-check" htmlFor={`${prefix}-privacy`}>
            <input
              id={`${prefix}-privacy`}
              name="privacyConsent"
              type="checkbox"
              value="1"
              required
            />
            <span>
              Acepto la{" "}
              <Link href="/privacidad" className="s-link">
                política de privacidad
              </Link>{" "}
              y declaro que tengo 14 años o más.
            </span>
          </label>

          <div className="s-cta-row">
            <button
              type="submit"
              className="s-btn"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Enviando…" : "Enviar"}
            </button>
          </div>
        </div>
      </div>

      <p
        className="s-consulta-feedback s-muted mt-4 text-sm"
        data-consulta-feedback
        tabIndex={-1}
        role="status"
        aria-live="polite"
      >
        {message}
      </p>
    </form>
  );
}
