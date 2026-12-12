import { NextResponse } from "next/server";
import {
  CONSULTA_ALLOWED_EXT,
  CONSULTA_ALLOWED_MIME,
  CONSULTA_MAX_BYTES,
  extOf,
  matchesMagicBytes,
} from "../../lib/consultaAdjunto";
import {
  clientIp,
  consumeConsultaSlot,
} from "../../lib/consultaRateLimit";
import {
  escapeHtml,
  mailConfig,
  sendHtmlMail,
  type MailAttachment,
} from "../../lib/mail";
import { SITE } from "../../lib/site";

export const runtime = "nodejs";

function json(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, { status });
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
  const mensaje = String(form.get("mensaje") || "").trim();
  const asignatura = String(form.get("asignatura") || "java").trim() || "java";

  if (!email || !mensaje) {
    return json(
      { error: true, message: "Indica correo y mensaje." },
      400,
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: true, message: "El correo no es válido." }, 400);
  }

  const { configured } = mailConfig();
  if (!configured) {
    return json(
      {
        error: true,
        message:
          "El formulario no está configurado. Usa WhatsApp o reserva una clase.",
      },
      503,
    );
  }

  const attachments: MailAttachment[] = [];
  const file = form.get("adjunto");
  if (file && typeof file !== "string" && file.size > 0) {
    if (file.size > CONSULTA_MAX_BYTES) {
      return json(
        {
          error: true,
          message: "El adjunto supera 3 MB. Comprime el PDF o ZIP.",
        },
        400,
      );
    }
    const filename = file.name || "adjunto";
    const ext = extOf(filename);
    const mime = (file.type || "").toLowerCase();
    if (!CONSULTA_ALLOWED_EXT.has(ext)) {
      return json(
        { error: true, message: "Solo se admiten PDF o ZIP." },
        400,
      );
    }
    if (mime && !CONSULTA_ALLOWED_MIME.has(mime)) {
      return json(
        { error: true, message: "Tipo de fichero no permitido." },
        400,
      );
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    if (!matchesMagicBytes(buffer, ext)) {
      return json(
        {
          error: true,
          message: "El adjunto no es un PDF o ZIP válido.",
        },
        400,
      );
    }
    attachments.push({
      filename,
      content: buffer,
      contentType: ext === ".pdf" ? "application/pdf" : "application/zip",
    });
  }

  const quien = nombre || email;
  const subject = `Consulta ${asignatura} · ${quien}`;
  const html = `
    <p>Consulta de alumno (formulario web). No es un correo comercial al alumno.</p>
    ${nombre ? `<p><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>` : ""}
    <p><strong>Correo:</strong> ${escapeHtml(email)}</p>
    <p><strong>Asignatura:</strong> ${escapeHtml(asignatura)}</p>
    <p><strong>Consentimiento:</strong> política de privacidad y 14 años o más.</p>
    <p><strong>Mensaje:</strong></p>
    <p>${escapeHtml(mensaje).replace(/\n/g, "<br>")}</p>
    ${
      attachments.length
        ? `<p><strong>Adjunto:</strong> ${escapeHtml(attachments[0]!.filename)}</p>`
        : ""
    }
    <p>Dominio: ${escapeHtml(SITE.domain)}</p>
  `;

  try {
    await sendHtmlMail({
      subject,
      html,
      replyTo: email,
      attachments,
    });
    return json({ ok: true });
  } catch (err) {
    console.error("Error enviando consulta:", err);
    return json(
      {
        error: true,
        message: "No se pudo enviar. Prueba WhatsApp o reserva una clase.",
      },
      500,
    );
  }
}
