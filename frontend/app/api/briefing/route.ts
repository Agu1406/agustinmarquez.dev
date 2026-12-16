import { NextResponse } from "next/server";
import {
  BRIEFING_ACCIONES,
  BRIEFING_MATERIAL,
  BRIEFING_TIPOS,
} from "../../lib/briefing";
import {
  clientIp,
  consumeConsultaSlot,
} from "../../lib/consultaRateLimit";
import { escapeHtml, mailConfig, sendHtmlMail } from "../../lib/mail";
import { SITE } from "../../lib/site";

export const runtime = "nodejs";

function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status });
}

function labelOf(
  list: readonly { value: string; label: string }[],
  value: string,
): string {
  return list.find((item) => item.value === value)?.label || value;
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!consumeConsultaSlot(ip)) {
    return json(
      {
        error: true,
        message: "Demasiados envíos. Prueba más tarde o usa WhatsApp.",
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

  const privacy = String(form.get("privacyConsent") || "");
  if (privacy !== "1") {
    return json(
      {
        error: true,
        message:
          "Debes aceptar la política de privacidad y declarar que tienes 14 años o más.",
      },
      400,
    );
  }

  const nombre = String(form.get("nombre") || "").trim();
  const email = String(form.get("email") || "").trim();
  const telefono = String(form.get("telefono") || "").trim();
  const negocio = String(form.get("negocio") || "").trim();
  const ciudad = String(form.get("ciudad") || "").trim();
  const tipo = String(form.get("tipo") || "").trim();
  const ofrece = String(form.get("ofrece") || "").trim();
  const publico = String(form.get("publico") || "").trim();
  const accion = String(form.get("accion") || "").trim();
  const dominio = String(form.get("dominio") || "").trim();
  const material = String(form.get("material") || "").trim();
  const plazo = String(form.get("plazo") || "").trim();
  const notas = String(form.get("notas") || "").trim();

  if (!nombre || !email || !negocio || !ciudad || !ofrece || !publico) {
    return json(
      { error: true, message: "Completa los campos obligatorios." },
      400,
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: true, message: "El correo no es válido." }, 400);
  }
  if (!BRIEFING_TIPOS.some((item) => item.value === tipo)) {
    return json({ error: true, message: "Tipo de encargo no válido." }, 400);
  }
  if (!BRIEFING_ACCIONES.some((item) => item.value === accion)) {
    return json({ error: true, message: "Acción principal no válida." }, 400);
  }
  if (!BRIEFING_MATERIAL.some((item) => item.value === material)) {
    return json({ error: true, message: "Material no válido." }, 400);
  }

  const { configured } = mailConfig();
  if (!configured) {
    return json(
      {
        error: true,
        message:
          "El formulario no está configurado. Usa el correo o WhatsApp de contacto.",
      },
      503,
    );
  }

  const subject = `Briefing · ${negocio} · ${nombre}`;
  const html = `
    <p>Briefing de encargo (formulario web).</p>
    <p><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>
    <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
    ${telefono ? `<p><strong>Teléfono:</strong> ${escapeHtml(telefono)}</p>` : ""}
    <p><strong>Negocio:</strong> ${escapeHtml(negocio)}</p>
    <p><strong>Ciudad:</strong> ${escapeHtml(ciudad)}</p>
    <p><strong>Tipo:</strong> ${escapeHtml(labelOf(BRIEFING_TIPOS, tipo))}</p>
    <p><strong>Qué ofrece:</strong></p>
    <p>${escapeHtml(ofrece).replace(/\n/g, "<br>")}</p>
    <p><strong>Público:</strong></p>
    <p>${escapeHtml(publico).replace(/\n/g, "<br>")}</p>
    <p><strong>Acción principal:</strong> ${escapeHtml(labelOf(BRIEFING_ACCIONES, accion))}</p>
    ${dominio ? `<p><strong>Dominio:</strong> ${escapeHtml(dominio)}</p>` : ""}
    <p><strong>Material:</strong> ${escapeHtml(labelOf(BRIEFING_MATERIAL, material))}</p>
    ${plazo ? `<p><strong>Plazo:</strong> ${escapeHtml(plazo)}</p>` : ""}
    ${
      notas
        ? `<p><strong>Notas:</strong></p><p>${escapeHtml(notas).replace(/\n/g, "<br>")}</p>`
        : ""
    }
    <p><strong>Consentimiento:</strong> política de privacidad y 14 años o más.</p>
    <p>Dominio sitio: ${escapeHtml(SITE.domain)}</p>
  `;

  try {
    await sendHtmlMail({
      subject,
      html,
      replyTo: email,
    });
    return json({ ok: true });
  } catch (err) {
    console.error("Error enviando briefing:", err);
    return json(
      {
        error: true,
        message:
          "No se pudo enviar. Prueba el correo o WhatsApp de contacto.",
      },
      500,
    );
  }
}
