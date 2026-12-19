"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  BRIEFING_ACCIONES,
  BRIEFING_FASES,
  BRIEFING_NECESIDADES,
  BRIEFING_PLAZOS,
  BRIEFING_PRESUPUESTO,
  BRIEFING_PUBLICO_TIPO,
  BRIEFING_TIPOS,
  BRIEFING_UI,
  BRIEFING_WEB_ESTADO,
  briefingAlcanceCopy,
  type BriefingTipo,
} from "../lib/briefing";
import { HERO_IMAGES, SITE } from "../lib/site";

type Props = {
  idPrefix?: string;
  className?: string;
};

const TOTAL = BRIEFING_FASES.length;
const CP_PATTERN = "^\\d{5}$";
/** Misma cota que `consultaAdjunto` (solo cliente: no importar Buffer). */
const ADJUNTO_MAX_BYTES = 3 * 1024 * 1024;

/**
 * Briefing por fases (lenguaje pyme). Envía a `/api/briefing`.
 * Shell inset: wizard form | foto lateral.
 *
 * @author Agu1406
 * @since 17/12/2026
 * @version 7.1.0
 */
export function BriefingForm({
  idPrefix = "briefing",
  className = "",
}: Props) {
  const reactId = useId();
  const prefix = `${idPrefix}-${reactId.replace(/:/g, "")}`;
  const titleId = `${prefix}-titulo`;
  const necesidadesErrorId = `${prefix}-necesidades-error`;
  const adjuntoLabelId = `${prefix}-adjunto-label`;
  const adjuntoStatusId = `${prefix}-adjunto-status`;
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [tipo, setTipo] = useState<BriefingTipo>("web");
  const [webEstado, setWebEstado] = useState("nueva");
  const [necesidadesInvalid, setNecesidadesInvalid] = useState(false);
  const [fileName, setFileName] = useState("");
  const [fileSizeLabel, setFileSizeLabel] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const alcance = briefingAlcanceCopy(tipo);
  const showWebFields = tipo === "web" || tipo === "no-seguro";
  const faseActual = BRIEFING_FASES[step];
  const progressPct = ((step + 1) / TOTAL) * 100;
  const shellTitle =
    status === "ok"
      ? BRIEFING_UI.successTitle
      : `${String(step + 1).padStart(2, "0")} · ${faseActual.title}`;
  const media = HERO_IMAGES.contacto;
  const hasAdjunto = Boolean(fileName);

  function formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function clearFile() {
    if (fileRef.current) {
      fileRef.current.value = "";
    }
    setFileName("");
    setFileSizeLabel("");
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      setFileName("");
      setFileSizeLabel("");
      return;
    }
    if (file.size > ADJUNTO_MAX_BYTES) {
      clearFile();
      setStatus("error");
      setMessage(BRIEFING_UI.msg.adjuntoTooBig);
      return;
    }
    const lower = file.name.toLowerCase();
    if (!lower.endsWith(".pdf") && !lower.endsWith(".zip")) {
      clearFile();
      setStatus("error");
      setMessage(BRIEFING_UI.msg.adjuntoBadExt);
      return;
    }
    setFileName(file.name);
    setFileSizeLabel(formatFileSize(file.size));
    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
  }

  function panelEl(index: number): HTMLElement | null {
    return formRef.current?.querySelector(
      `[data-briefing-step="${index}"]`,
    ) as HTMLElement | null;
  }

  function focusFirstInStep(index: number) {
    const panel = panelEl(index);
    const focusable = panel?.querySelector(
      "input:not([type='hidden']):not([tabindex='-1']), select, textarea, button",
    ) as HTMLElement | null;
    focusable?.focus();
  }

  function validateStep(index: number): boolean {
    const panel = panelEl(index);
    if (!panel) return true;
    const fields = panel.querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >("input, select, textarea");
    for (const field of fields) {
      if (field.name === "website") continue;
      if (field.type === "file") continue;
      if (!field.checkValidity()) {
        field.reportValidity();
        return false;
      }
    }
    if (index === 0) {
      const formEl = formRef.current;
      const emailVal = String(
        (formEl?.elements.namedItem("email") as HTMLInputElement | null)
          ?.value || "",
      ).trim();
      const telVal = String(
        (formEl?.elements.namedItem("telefono") as HTMLInputElement | null)
          ?.value || "",
      ).trim();
      if (!emailVal && !telVal) {
        setStatus("error");
        setMessage(BRIEFING_UI.msg.needContacto);
        queueMicrotask(() => {
          formRef.current
            ?.querySelector<HTMLElement>("[data-briefing-feedback]")
            ?.focus();
        });
        return false;
      }
    }
    if (index === 3) {
      const checks = panel.querySelectorAll<HTMLInputElement>(
        'input[name="necesidades"]:checked',
      );
      if (checks.length === 0) {
        setNecesidadesInvalid(true);
        queueMicrotask(() => {
          formRef.current
            ?.querySelector<HTMLElement>("[data-briefing-necesidades-error]")
            ?.focus();
        });
        return false;
      }
      setNecesidadesInvalid(false);
    }
    if (status === "error") {
      setStatus("idle");
      setMessage("");
    }
    return true;
  }

  function goNext() {
    if (!validateStep(step)) return;
    const next = Math.min(step + 1, TOTAL - 1);
    setStep(next);
    queueMicrotask(() => focusFirstInStep(next));
  }

  function goBack() {
    const prev = Math.max(step - 1, 0);
    setStep(prev);
    queueMicrotask(() => focusFirstInStep(prev));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "ok") return;
    if (step < TOTAL - 1) {
      goNext();
      return;
    }
    if (!validateStep(step)) return;

    const form = event.currentTarget;
    const feedback = form.querySelector(
      "[data-briefing-feedback]",
    ) as HTMLElement | null;
    const privacy = form.elements.namedItem(
      "privacyConsent",
    ) as HTMLInputElement | null;
    if (!privacy?.checked) {
      setStatus("error");
      setMessage(BRIEFING_UI.msg.needPrivacy);
      feedback?.focus();
      return;
    }

    const file = fileRef.current?.files?.[0];
    if (file && file.size > ADJUNTO_MAX_BYTES) {
      setStatus("error");
      setMessage(BRIEFING_UI.msg.adjuntoTooBig);
      feedback?.focus();
      return;
    }

    setStatus("sending");
    setMessage(BRIEFING_UI.msg.sending);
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
        setMessage(data.message || BRIEFING_UI.msg.sendFail);
        feedback?.focus();
        return;
      }
      setStatus("ok");
      setMessage(BRIEFING_UI.msg.ok);
      form.reset();
      clearFile();
      setTipo("web");
      setWebEstado("nueva");
      setNecesidadesInvalid(false);
      setStep(0);
      feedback?.focus();
    } catch {
      setStatus("error");
      setMessage(BRIEFING_UI.msg.sendFail);
      feedback?.focus();
    }
  }

  function stepPanel(index: number, children: ReactNode) {
    const fase = BRIEFING_FASES[index];
    const active = index === step;
    return (
      <div
        data-briefing-step={index}
        className={
          active
            ? "s-briefing-panel s-briefing-panel--active"
            : "s-briefing-panel"
        }
        hidden={!active}
        role="group"
        aria-label={fase.title}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={["s-briefing-shell", className].filter(Boolean).join(" ")}
      aria-labelledby={titleId}
    >
      <p id={titleId} className="s-briefing-shell-title">
        {shellTitle}
      </p>

      <div className="s-briefing-shell-body">
        <div className="s-briefing-shell-form">
          <form
            ref={formRef}
            className="s-consulta-form s-briefing-form"
            onSubmit={onSubmit}
            noValidate
          >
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

            {status === "ok" ? (
              <div className="s-briefing-success">
                <p className="s-briefing-success-lead">{message}</p>
                <p className="s-muted s-text-ui">
                  {BRIEFING_UI.successExtraBefore}{" "}
                  <a href={`mailto:${SITE.email}`} className="s-link">
                    {SITE.email}
                  </a>{" "}
                  {BRIEFING_UI.successExtraOr}{" "}
                  <a href={SITE.whatsappUrl} className="s-link">
                    WhatsApp
                  </a>
                  .
                </p>
                <button
                  type="button"
                  className="s-btn-secondary"
                  onClick={() => {
                    setStatus("idle");
                    setMessage("");
                    setStep(0);
                    queueMicrotask(() => focusFirstInStep(0));
                  }}
                >
                  {BRIEFING_UI.btnOtro}
                </button>
                <p
                  data-briefing-feedback
                  tabIndex={-1}
                  className="sr-only"
                  role="status"
                  aria-live="polite"
                >
                  {message}
                </p>
              </div>
            ) : (
              <>
                <div
                  className="s-briefing-progress s-briefing-progress--mobile"
                  aria-live="polite"
                >
                  <p className="s-briefing-progress-meta s-text-ui">
                    <span>{BRIEFING_UI.pasoDe(step + 1, TOTAL)}</span>
                    <span
                      className="s-briefing-progress-meta-sep"
                      aria-hidden="true"
                    >
                      ·
                    </span>
                    <span className="s-briefing-progress-meta-title">
                      {faseActual.title}
                    </span>
                  </p>
                  <div
                    className="s-briefing-progress-track"
                    role="progressbar"
                    aria-valuemin={1}
                    aria-valuemax={TOTAL}
                    aria-valuenow={step + 1}
                    aria-label={BRIEFING_UI.progressBarAria(step + 1, TOTAL)}
                  >
                    <div
                      className="s-briefing-progress-fill"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                </div>

                <div className="s-consulta-fields s-briefing-fields">
                  {stepPanel(
                    0,
                    <>
                      <label
                        className="s-consulta-label"
                        htmlFor={`${prefix}-nombre`}
                      >
                        {BRIEFING_UI.labels.nombre}
                        <input
                          id={`${prefix}-nombre`}
                          name="nombre"
                          type="text"
                          required
                          autoComplete="name"
                          className="s-consulta-input"
                        />
                      </label>
                      <div className="s-consulta-row">
                        <label
                          className="s-consulta-label"
                          htmlFor={`${prefix}-telefono`}
                        >
                          {BRIEFING_UI.labels.telefono}
                          <input
                            id={`${prefix}-telefono`}
                            name="telefono"
                            type="tel"
                            autoComplete="tel"
                            className="s-consulta-input"
                          />
                        </label>
                        <label
                          className="s-consulta-label"
                          htmlFor={`${prefix}-email`}
                        >
                          {BRIEFING_UI.labels.email}
                          <input
                            id={`${prefix}-email`}
                            name="email"
                            type="email"
                            autoComplete="email"
                            className="s-consulta-input"
                          />
                        </label>
                      </div>
                      <label
                        className="s-consulta-label"
                        htmlFor={`${prefix}-ofrece`}
                      >
                        {BRIEFING_UI.labels.ofrece}
                        <textarea
                          id={`${prefix}-ofrece`}
                          name="ofrece"
                          required
                          rows={3}
                          className="s-consulta-input s-consulta-textarea"
                          placeholder={BRIEFING_UI.placeholders.ofrece}
                        />
                      </label>
                    </>,
                  )}

                  {stepPanel(
                    1,
                    <>
                      <div className="s-consulta-row">
                        <label
                          className="s-consulta-label"
                          htmlFor={`${prefix}-negocio`}
                        >
                          {BRIEFING_UI.labels.negocio}
                          <input
                            id={`${prefix}-negocio`}
                            name="negocio"
                            type="text"
                            required
                            className="s-consulta-input"
                            placeholder={BRIEFING_UI.placeholders.negocio}
                          />
                        </label>
                        <label
                          className="s-consulta-label"
                          htmlFor={`${prefix}-codigoPostal`}
                        >
                          {BRIEFING_UI.labels.codigoPostal}
                          <input
                            id={`${prefix}-codigoPostal`}
                            name="codigoPostal"
                            type="text"
                            required
                            inputMode="numeric"
                            autoComplete="postal-code"
                            pattern={CP_PATTERN}
                            maxLength={5}
                            className="s-consulta-input"
                            placeholder={BRIEFING_UI.placeholders.codigoPostal}
                          />
                        </label>
                      </div>
                      <label
                        className="s-consulta-label"
                        htmlFor={`${prefix}-publicoTipo`}
                      >
                        {BRIEFING_UI.labels.publicoTipo}
                        <select
                          id={`${prefix}-publicoTipo`}
                          name="publicoTipo"
                          required
                          className="s-consulta-input"
                          defaultValue="ambos"
                        >
                          {BRIEFING_PUBLICO_TIPO.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label
                        className="s-consulta-label"
                        htmlFor={`${prefix}-publico`}
                      >
                        {BRIEFING_UI.labels.publico}
                        <textarea
                          id={`${prefix}-publico`}
                          name="publico"
                          rows={2}
                          className="s-consulta-input s-consulta-textarea"
                          placeholder={BRIEFING_UI.placeholders.publico}
                        />
                      </label>
                    </>,
                  )}

                  {stepPanel(
                    2,
                    <>
                      <label
                        className="s-consulta-label"
                        htmlFor={`${prefix}-tipo`}
                      >
                        {BRIEFING_UI.labels.tipo}
                        <select
                          id={`${prefix}-tipo`}
                          name="tipo"
                          required
                          className="s-consulta-input"
                          value={tipo}
                          onChange={(e) => {
                            const next = e.target.value as BriefingTipo;
                            setTipo(next);
                            if (next === "web" || next === "no-seguro") {
                              setWebEstado((prev) =>
                                prev === "no-aplica" ? "nueva" : prev,
                              );
                            } else {
                              setWebEstado("no-aplica");
                            }
                          }}
                        >
                          {BRIEFING_TIPOS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      {showWebFields ? (
                        <label
                          className="s-consulta-label"
                          htmlFor={`${prefix}-webEstado`}
                        >
                          {BRIEFING_UI.labels.webEstado}
                          <select
                            id={`${prefix}-webEstado`}
                            name="webEstado"
                            required
                            className="s-consulta-input"
                            value={webEstado}
                            onChange={(e) => setWebEstado(e.target.value)}
                          >
                            {BRIEFING_WEB_ESTADO.filter(
                              (opt) => opt.value !== "no-aplica",
                            ).map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        </label>
                      ) : (
                        <input
                          type="hidden"
                          name="webEstado"
                          value="no-aplica"
                        />
                      )}
                      <label
                        className="s-consulta-label"
                        htmlFor={`${prefix}-exito`}
                      >
                        {alcance.exitoLabel}
                        <textarea
                          id={`${prefix}-exito`}
                          name="exito"
                          required
                          rows={3}
                          className="s-consulta-input s-consulta-textarea"
                          placeholder={BRIEFING_UI.placeholders.exito}
                        />
                      </label>
                    </>,
                  )}

                  {stepPanel(
                    3,
                    <>
                      <label
                        className="s-consulta-label"
                        htmlFor={`${prefix}-accion`}
                      >
                        {alcance.accionLabel}
                        <select
                          id={`${prefix}-accion`}
                          name="accion"
                          required
                          className="s-consulta-input"
                          defaultValue="whatsapp"
                        >
                          {BRIEFING_ACCIONES.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <fieldset
                        className="s-briefing-checkset"
                        aria-invalid={necesidadesInvalid || undefined}
                        aria-describedby={
                          necesidadesInvalid ? necesidadesErrorId : undefined
                        }
                      >
                        <legend className="s-consulta-label">
                          {alcance.necesidadesLead}
                        </legend>
                        <ul className="s-briefing-checklist">
                          {BRIEFING_NECESIDADES.map((opt) => (
                            <li key={opt.value}>
                              <label className="s-briefing-tile">
                                <input
                                  type="checkbox"
                                  name="necesidades"
                                  value={opt.value}
                                  className="s-briefing-tile-input"
                                  onChange={() => {
                                    if (necesidadesInvalid) {
                                      setNecesidadesInvalid(false);
                                    }
                                    if (status === "error") {
                                      setStatus("idle");
                                      setMessage("");
                                    }
                                  }}
                                />
                                <span className="s-briefing-tile-label">
                                  {opt.label}
                                </span>
                              </label>
                            </li>
                          ))}
                        </ul>
                        {necesidadesInvalid ? (
                          <p
                            id={necesidadesErrorId}
                            data-briefing-necesidades-error
                            tabIndex={-1}
                            className="s-consulta-feedback s-consulta-feedback--error s-briefing-field-error"
                            role="alert"
                          >
                            {BRIEFING_UI.msg.needNecesidad}
                          </p>
                        ) : null}
                      </fieldset>
                    </>,
                  )}

                  {stepPanel(
                    4,
                    <>
                      <p className="s-muted s-text-ui s-briefing-step-lead">
                        {BRIEFING_UI.labels.materialLead}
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
                      {hasAdjunto ? (
                        <div
                          className="s-briefing-dropzone s-briefing-dropzone--filled"
                          id={adjuntoStatusId}
                          aria-live="polite"
                        >
                          <div className="s-briefing-file-chip">
                            <button
                              type="button"
                              id={adjuntoLabelId}
                              className="s-briefing-file-chip__main"
                              onClick={() => fileRef.current?.click()}
                              aria-label={BRIEFING_UI.adjuntoChange}
                            >
                              <span
                                className="s-briefing-file-chip__icon"
                                aria-hidden="true"
                              >
                                <svg
                                  width="20"
                                  height="20"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="1.75"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                >
                                  <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
                                  <path d="M14 3v5h5" />
                                  <path d="M9 13h6" />
                                  <path d="M9 17h4" />
                                </svg>
                              </span>
                              <span className="s-briefing-file-chip__meta">
                                <span className="s-briefing-file-chip__name">
                                  {fileName}
                                </span>
                                {fileSizeLabel ? (
                                  <span className="s-muted s-text-ui s-briefing-file-chip__size">
                                    {fileSizeLabel}
                                  </span>
                                ) : null}
                              </span>
                            </button>
                            <button
                              type="button"
                              className="s-briefing-file-chip__remove"
                              onClick={clearFile}
                              aria-label={BRIEFING_UI.adjuntoQuitar}
                            >
                              <span aria-hidden="true">×</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          type="button"
                          id={adjuntoLabelId}
                          className="s-briefing-dropzone"
                          aria-describedby={adjuntoStatusId}
                          onClick={() => fileRef.current?.click()}
                        >
                          <span className="s-briefing-dropzone-title">
                            {BRIEFING_UI.adjuntoEmptyTitle}
                          </span>
                          <span
                            id={adjuntoStatusId}
                            className="s-muted s-text-ui s-briefing-dropzone-hint"
                          >
                            {BRIEFING_UI.adjuntoEmptyHint}
                          </span>
                          <span className="s-briefing-dropzone-cta">
                            {BRIEFING_UI.adjuntoBtn}
                          </span>
                        </button>
                      )}
                    </>,
                  )}

                  {stepPanel(
                    5,
                    <>
                      <label
                        className="s-consulta-label"
                        htmlFor={`${prefix}-plazo`}
                      >
                        {BRIEFING_UI.labels.plazo}
                        <select
                          id={`${prefix}-plazo`}
                          name="plazo"
                          required
                          className="s-consulta-input"
                          defaultValue="flexible"
                        >
                          {BRIEFING_PLAZOS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label
                        className="s-consulta-label"
                        htmlFor={`${prefix}-presupuesto`}
                      >
                        {BRIEFING_UI.labels.presupuesto}
                        <select
                          id={`${prefix}-presupuesto`}
                          name="presupuesto"
                          required
                          className="s-consulta-input"
                          defaultValue="hablarlo"
                        >
                          {BRIEFING_PRESUPUESTO.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label
                        className="s-consulta-label"
                        htmlFor={`${prefix}-notas`}
                      >
                        {BRIEFING_UI.labels.notas}
                        <textarea
                          id={`${prefix}-notas`}
                          name="notas"
                          rows={3}
                          className="s-consulta-input s-consulta-textarea"
                          placeholder={BRIEFING_UI.placeholders.notas}
                        />
                      </label>
                      <div className="s-consulta-acciones-meta">
                        <label
                          className="s-consulta-check"
                          htmlFor={`${prefix}-privacy`}
                        >
                          <input
                            id={`${prefix}-privacy`}
                            name="privacyConsent"
                            type="checkbox"
                            value="1"
                            required
                          />
                          <span>
                            {BRIEFING_UI.privacyBeforeLink}{" "}
                            <Link href="/privacidad" className="s-link">
                              {BRIEFING_UI.privacyLink}
                            </Link>{" "}
                            {BRIEFING_UI.privacyAfterLink}
                          </span>
                        </label>
                      </div>
                    </>,
                  )}

                  <div className="s-briefing-step-nav">
                    {step > 0 ? (
                      <button
                        type="button"
                        className="s-btn-secondary"
                        onClick={goBack}
                      >
                        {BRIEFING_UI.btnAtras}
                      </button>
                    ) : (
                      <Link href="/" className="s-btn-secondary">
                        {BRIEFING_UI.btnInicio}
                      </Link>
                    )}
                    {step < TOTAL - 1 ? (
                      <button
                        type="button"
                        className="s-btn"
                        onClick={goNext}
                      >
                        {BRIEFING_UI.btnSiguiente}
                      </button>
                    ) : (
                      <button
                        type="submit"
                        className="s-btn"
                        disabled={status === "sending"}
                      >
                        {status === "sending"
                          ? BRIEFING_UI.btnEnviando
                          : BRIEFING_UI.btnEnviar}
                      </button>
                    )}
                  </div>

                  <p
                    data-briefing-feedback
                    tabIndex={-1}
                    className={
                      status === "error"
                        ? "s-consulta-feedback s-consulta-feedback--error"
                        : "s-consulta-feedback"
                    }
                    role="status"
                    aria-live="polite"
                  >
                    {message}
                  </p>
                </div>
              </>
            )}
          </form>
        </div>

        <div className="s-briefing-shell-media" aria-hidden="true">
          <Image
            src={media.src}
            alt=""
            fill
            className="s-briefing-shell-img"
            sizes="(min-width: 768px) 24vw, 100vw"
            priority={false}
          />
        </div>
      </div>
    </div>
  );
}
