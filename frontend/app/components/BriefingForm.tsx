"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import {
  BRIEFING_ACCIONES,
  BRIEFING_MATERIAL,
  BRIEFING_TIPOS,
} from "../lib/briefing";
import { SITE } from "../lib/site";

type Props = {
  idPrefix?: string;
  className?: string;
};

/**
 * Briefing de encargo: negocio, público, acción y materiales.
 * Envía a `/api/briefing` (mismo criterio legal que la consulta).
 *
 * @author Agu1406
 * @since 16/12/2026
 * @version 1.0.0
 */
export function BriefingForm({
  idPrefix = "briefing",
  className = "",
}: Props) {
  const reactId = useId();
  const prefix = `${idPrefix}-${reactId.replace(/:/g, "")}`;
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const feedback = form.querySelector(
      "[data-briefing-feedback]",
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

    setStatus("sending");
    setMessage("Enviando…");
    const body = new FormData(form);

    try {
      const res = await fetch("/api/briefing", {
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
            "No se pudo enviar. Usa el correo o WhatsApp del contacto.",
        );
        feedback?.focus();
        return;
      }
      setStatus("ok");
      setMessage(
        "Briefing enviado. Te respondo por correo con los siguientes pasos.",
      );
      form.reset();
      feedback?.focus();
    } catch {
      setStatus("error");
      setMessage(
        "No se pudo enviar. Usa el correo o WhatsApp del contacto.",
      );
      feedback?.focus();
    }
  }

  return (
    <form
      className={["s-consulta-form", "s-briefing-form", className]
        .filter(Boolean)
        .join(" ")}
      onSubmit={onSubmit}
      noValidate
    >
      <p className="s-muted s-consulta-lead">
        Campos con sentido para presupuesto y alcance. Si prefieres no usar el
        formulario, escribe a{" "}
        <a href={`mailto:${SITE.email}`} className="s-link">
          {SITE.email}
        </a>{" "}
        o por{" "}
        <a href={SITE.whatsappUrl} className="s-link">
          WhatsApp
        </a>
        .
      </p>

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
            Tu nombre
            <input
              id={`${prefix}-nombre`}
              name="nombre"
              type="text"
              required
              autoComplete="name"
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

        <div className="s-consulta-row">
          <label className="s-consulta-label" htmlFor={`${prefix}-telefono`}>
            Teléfono (opcional)
            <input
              id={`${prefix}-telefono`}
              name="telefono"
              type="tel"
              autoComplete="tel"
              className="s-consulta-input"
            />
          </label>
          <label className="s-consulta-label" htmlFor={`${prefix}-negocio`}>
            Nombre del negocio
            <input
              id={`${prefix}-negocio`}
              name="negocio"
              type="text"
              required
              className="s-consulta-input"
            />
          </label>
        </div>

        <label className="s-consulta-label" htmlFor={`${prefix}-ciudad`}>
          Ciudad o zona
          <input
            id={`${prefix}-ciudad`}
            name="ciudad"
            type="text"
            required
            className="s-consulta-input"
            placeholder="Por ejemplo Madrid"
          />
        </label>

        <label className="s-consulta-label" htmlFor={`${prefix}-tipo`}>
          Tipo de encargo
          <select
            id={`${prefix}-tipo`}
            name="tipo"
            required
            className="s-consulta-input"
            defaultValue="web"
          >
            {BRIEFING_TIPOS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="s-consulta-label" htmlFor={`${prefix}-ofrece`}>
          Qué ofreces
          <textarea
            id={`${prefix}-ofrece`}
            name="ofrece"
            required
            rows={3}
            className="s-consulta-input s-consulta-textarea"
            placeholder="Servicios o productos, en pocas frases"
          />
        </label>

        <label className="s-consulta-label" htmlFor={`${prefix}-publico`}>
          A quién te diriges
          <textarea
            id={`${prefix}-publico`}
            name="publico"
            required
            rows={2}
            className="s-consulta-input s-consulta-textarea"
            placeholder="Clientes locales, empresas, particulares…"
          />
        </label>

        <label className="s-consulta-label" htmlFor={`${prefix}-accion`}>
          Acción principal en la home
          <select
            id={`${prefix}-accion`}
            name="accion"
            required
            className="s-consulta-input"
            defaultValue="llamar"
          >
            {BRIEFING_ACCIONES.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="s-consulta-label" htmlFor={`${prefix}-dominio`}>
          Dominio (si ya tienes)
          <input
            id={`${prefix}-dominio`}
            name="dominio"
            type="text"
            className="s-consulta-input"
            placeholder="ejemplo.es o «aún no»"
          />
        </label>

        <label className="s-consulta-label" htmlFor={`${prefix}-material`}>
          Textos e imágenes
          <select
            id={`${prefix}-material`}
            name="material"
            required
            className="s-consulta-input"
            defaultValue="parcial"
          >
            {BRIEFING_MATERIAL.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>

        <label className="s-consulta-label" htmlFor={`${prefix}-plazo`}>
          Plazo orientativo (opcional)
          <input
            id={`${prefix}-plazo`}
            name="plazo"
            type="text"
            className="s-consulta-input"
            placeholder="Sin fecha fija, antes de verano…"
          />
        </label>

        <label className="s-consulta-label" htmlFor={`${prefix}-notas`}>
          Notas
          <textarea
            id={`${prefix}-notas`}
            name="notas"
            rows={4}
            className="s-consulta-input s-consulta-textarea"
            placeholder="Referencias, competencia, lo que no quieres en la web…"
          />
        </label>

        <div className="s-consulta-acciones">
          <div className="s-consulta-acciones-meta">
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
          </div>
          <div className="s-consulta-acciones-btns">
            <button
              type="submit"
              className="s-btn"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Enviando…" : "Enviar briefing"}
            </button>
          </div>
        </div>

        <p
          data-briefing-feedback
          tabIndex={-1}
          className={
            status === "error"
              ? "s-consulta-feedback s-consulta-feedback--error"
              : status === "ok"
                ? "s-consulta-feedback s-consulta-feedback--ok"
                : "s-consulta-feedback"
          }
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
      </div>
    </form>
  );
}
