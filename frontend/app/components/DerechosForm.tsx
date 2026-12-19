"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { SITE } from "../lib/site";

const RIGHTS = [
  ["acceso", "Acceso"],
  ["rectificacion", "Rectificación"],
  ["supresion", "Supresión"],
  ["oposicion", "Oposición"],
  ["limitacion", "Limitación"],
  ["portabilidad", "Portabilidad"],
] as const;

/**
 * Formulario de solicitud de derechos (RGPD / LOPDGDD). Envía a `/api/derechos`.
 *
 * @author Agu1406
 * @since 31/10/2026
 * @version 2.0.0
 */
export default function DerechosForm() {
  const reactId = useId();
  const prefix = `derechos-${reactId.replace(/:/g, "")}`;
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const feedback = form.querySelector(
      "[data-derechos-feedback]",
    ) as HTMLElement | null;
    const privacidad = form.elements.namedItem(
      "privacidad",
    ) as HTMLInputElement | null;
    const edad = form.elements.namedItem("edad") as HTMLInputElement | null;
    if (!privacidad?.checked || !edad?.checked) {
      setStatus("error");
      setMessage(
        "Debes confirmar que has leído la política de privacidad y que tienes 14 años o más.",
      );
      feedback?.focus();
      return;
    }

    setStatus("sending");
    setMessage("Enviando…");
    const body = new FormData(form);

    try {
      const res = await fetch("/api/derechos", {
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
          data.message || `No se pudo enviar. Escribe a ${SITE.email}.`,
        );
        feedback?.focus();
        return;
      }
      setStatus("ok");
      setMessage("Solicitud enviada. Te responderé por correo.");
      form.reset();
      feedback?.focus();
    } catch {
      setStatus("error");
      setMessage(`No se pudo enviar. Escribe a ${SITE.email}.`);
      feedback?.focus();
    }
  }

  return (
    <form className="s-stack mt-8" onSubmit={onSubmit} noValidate>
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
      <label htmlFor={`${prefix}-derecho`}>
        Derecho
        <select
          id={`${prefix}-derecho`}
          name="derecho"
          required
          className="s-field"
          defaultValue=""
        >
          <option value="" disabled>
            Elige un derecho
          </option>
          {RIGHTS.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label htmlFor={`${prefix}-correo`}>
        Correo
        <input
          id={`${prefix}-correo`}
          name="correo"
          type="email"
          required
          autoComplete="email"
          className="s-field"
        />
      </label>
      <label htmlFor={`${prefix}-mensaje`}>
        Mensaje
        <textarea
          id={`${prefix}-mensaje`}
          name="mensaje"
          required
          rows={5}
          className="s-field"
        />
      </label>
      <label htmlFor={`${prefix}-privacidad`} className="s-check">
        <input
          id={`${prefix}-privacidad`}
          name="privacidad"
          type="checkbox"
          required
          value="leida"
        />
        <span>He leído la política de privacidad.</span>
      </label>
      <p>
        Está en{" "}
        <Link href="/privacidad" className="s-link">
          esta página
        </Link>
        .
      </p>
      <label htmlFor={`${prefix}-edad`} className="s-check">
        <input
          id={`${prefix}-edad`}
          name="edad"
          type="checkbox"
          required
          value="si"
        />
        <span>Confirmo que tengo 14 años o más.</span>
      </label>
      <button
        type="submit"
        className="s-btn w-fit"
        disabled={status === "sending"}
      >
        {status === "sending" ? "Enviando…" : "Enviar solicitud"}
      </button>
      {message ? (
        <p
          className={
            status === "error"
              ? "s-consulta-feedback s-consulta-feedback--error"
              : "s-muted text-sm"
          }
          data-derechos-feedback
          tabIndex={-1}
          role={status === "error" ? "alert" : "status"}
        >
          {message}
        </p>
      ) : (
        <p
          className="s-muted text-sm"
          data-derechos-feedback
          tabIndex={-1}
        >
          El derecho que elijas va en el mensaje. No se guarda en una base de
          datos. También puedes escribir a {SITE.email}.
        </p>
      )}
    </form>
  );
}
