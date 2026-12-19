import { NextResponse } from "next/server";
import {
  clientIp,
  consumeConsultaSlot,
} from "../../lib/consultaRateLimit";
import { escapeHtml, mailConfig, sendHtmlMail } from "../../lib/mail";
import { SITE } from "../../lib/site";

export const runtime = "nodejs";

const DERECHOS = {
  acceso: "Acceso",
  rectificacion: "Rectificación",
  supresion: "Supresión",
  oposicion: "Oposición",
  limitacion: "Limitación",
  portabilidad: "Portabilidad",
} as const;

type DerechoId = keyof typeof DERECHOS;

function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status });
}

function isDerecho(value: string): value is DerechoId {
  return value in DERECHOS;
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!consumeConsultaSlot(ip)) {
    return json(
      {
        error: true,
        message: `Demasiados envíos. Prueba más tarde o escribe a ${SITE.email}.`,
      },
      429,
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: true, message: "Datos inválidos." }, 400);
  }

  const honeypot = String(form.get("website") || "").trim();
  if (honeypot) {
    return json({ ok: true });
  }

  const privacidad = String(form.get("privacidad") || "");
  const edad = String(form.get("edad") || "");
  if (privacidad !== "leida" || edad !== "si") {
    return json(
      {
        error: true,
        message:
          "Debes confirmar que has leído la política de privacidad y que tienes 14 años o más.",
      },
      400,
    );
  }

  const derecho = String(form.get("derecho") || "").trim();
  const correo = String(form.get("correo") || "").trim();
  const mensaje = String(form.get("mensaje") || "").trim();

  if (!isDerecho(derecho)) {
    return json({ error: true, message: "Elige un derecho de la lista." }, 400);
  }
  if (!correo || !mensaje) {
    return json(
      { error: true, message: "Indica correo y mensaje." },
      400,
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    return json({ error: true, message: "El correo no es válido." }, 400);
  }

  const { configured } = mailConfig();
  if (!configured) {
    return json(
      {
        error: true,
        message: `El formulario no está configurado. Escribe a ${SITE.email}.`,
      },
      503,
    );
  }

  const etiqueta = DERECHOS[derecho];
  const html = `
    <p>Solicitud de derechos (formulario web). No es un correo comercial.</p>
    <p><strong>Derecho:</strong> ${escapeHtml(etiqueta)}</p>
    <p><strong>Correo:</strong> ${escapeHtml(correo)}</p>
    <p><strong>Consentimiento:</strong> política de privacidad leída y 14 años o más.</p>
    <p><strong>Mensaje:</strong></p>
    <p>${escapeHtml(mensaje).replace(/\n/g, "<br>")}</p>
    <p>Dominio: ${escapeHtml(SITE.domain)}</p>
  `;

  try {
    await sendHtmlMail({
      subject: `Solicitud de derechos · ${etiqueta}`,
      html,
      replyTo: correo,
    });
    return json({ ok: true });
  } catch (err) {
    console.error("Error enviando derechos:", err);
    return json(
      {
        error: true,
        message: `No se pudo enviar. Escribe a ${SITE.email}.`,
      },
      500,
    );
  }
}
