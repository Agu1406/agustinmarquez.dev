import { NextResponse } from "next/server";
import {
  BRIEFING_ACCIONES,
  BRIEFING_NECESIDADES,
  BRIEFING_PLAZOS,
  BRIEFING_PRESUPUESTO,
  BRIEFING_PUBLICO_TIPO,
  BRIEFING_TIPOS,
  BRIEFING_UI,
  BRIEFING_WEB_ESTADO,
} from "../../lib/briefing";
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

function labelOf(
  list: readonly { value: string; label: string }[],
  value: string,
): string {
  return list.find((item) => item.value === value)?.label || value;
}

function labelsOf(
  list: readonly { value: string; label: string }[],
  values: string[],
): string {
  return values.map((v) => labelOf(list, v)).join(", ");
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!consumeConsultaSlot(ip)) {
    return json(
      {
        error: true,
        message: BRIEFING_UI.msg.rateLimit,
      },
      429,
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ error: true, message: BRIEFING_UI.msg.invalidData }, 400);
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
        message: BRIEFING_UI.msg.needPrivacy,
      },
      400,
    );
  }

  const nombre = String(form.get("nombre") || "").trim();
  const email = String(form.get("email") || "").trim();
  const telefono = String(form.get("telefono") || "").trim();
  const negocio = String(form.get("negocio") || "").trim();
  const codigoPostal = String(form.get("codigoPostal") || "").trim();
  const ofrece = String(form.get("ofrece") || "").trim();
  const publicoTipo = String(form.get("publicoTipo") || "").trim();
  const publico = String(form.get("publico") || "").trim();
  const tipo = String(form.get("tipo") || "").trim();
  const webEstado = String(form.get("webEstado") || "").trim();
  const exito = String(form.get("exito") || "").trim();
  const accion = String(form.get("accion") || "").trim();
  const plazo = String(form.get("plazo") || "").trim();
  const presupuesto = String(form.get("presupuesto") || "").trim();
  const notas = String(form.get("notas") || "").trim();

  const necesidades = form
    .getAll("necesidades")
    .map((v) => String(v).trim())
    .filter(Boolean);

  if (!nombre || !negocio || !codigoPostal || !ofrece || !exito) {
    return json(
      { error: true, message: BRIEFING_UI.msg.missingRequired },
      400,
    );
  }
  if (!/^\d{5}$/.test(codigoPostal)) {
    return json(
      { error: true, message: BRIEFING_UI.msg.badCodigoPostal },
      400,
    );
  }
  if (!email && !telefono) {
    return json({ error: true, message: BRIEFING_UI.msg.needContacto }, 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ error: true, message: BRIEFING_UI.msg.badEmail }, 400);
  }
  if (!BRIEFING_TIPOS.some((item) => item.value === tipo)) {
    return json({ error: true, message: BRIEFING_UI.msg.badTipo }, 400);
  }
  if (!BRIEFING_PUBLICO_TIPO.some((item) => item.value === publicoTipo)) {
    return json({ error: true, message: BRIEFING_UI.msg.badPublico }, 400);
  }
  if (!BRIEFING_WEB_ESTADO.some((item) => item.value === webEstado)) {
    return json({ error: true, message: BRIEFING_UI.msg.badWebEstado }, 400);
  }
  if (!BRIEFING_ACCIONES.some((item) => item.value === accion)) {
    return json({ error: true, message: BRIEFING_UI.msg.badAccion }, 400);
  }
  if (!BRIEFING_PLAZOS.some((item) => item.value === plazo)) {
    return json({ error: true, message: BRIEFING_UI.msg.badPlazo }, 400);
  }
  if (!BRIEFING_PRESUPUESTO.some((item) => item.value === presupuesto)) {
    return json({ error: true, message: BRIEFING_UI.msg.badPresupuesto }, 400);
  }
  const necesidadOk = necesidades.every((v) =>
    BRIEFING_NECESIDADES.some((item) => item.value === v),
  );
  if (necesidades.length === 0 || !necesidadOk) {
    return json(
      { error: true, message: BRIEFING_UI.msg.needNecesidad },
      400,
    );
  }

  const attachments: MailAttachment[] = [];
  const file = form.get("adjunto");
  if (file && typeof file !== "string" && file.size > 0) {
    if (file.size > CONSULTA_MAX_BYTES) {
      return json(
        {
          error: true,
          message: BRIEFING_UI.msg.adjuntoTooBig,
        },
        400,
      );
    }
    const filename = file.name || "adjunto";
    const ext = extOf(filename);
    const mime = (file.type || "").toLowerCase();
    if (!CONSULTA_ALLOWED_EXT.has(ext)) {
      return json(
        { error: true, message: BRIEFING_UI.msg.adjuntoBadExt },
        400,
      );
    }
    if (mime && !CONSULTA_ALLOWED_MIME.has(mime)) {
      return json(
        { error: true, message: BRIEFING_UI.msg.adjuntoBadMime },
        400,
      );
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    if (!matchesMagicBytes(buffer, ext)) {
      return json(
        {
          error: true,
          message: BRIEFING_UI.msg.adjuntoBadMagic,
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

  const { configured } = mailConfig();
  if (!configured) {
    return json(
      {
        error: true,
        message: BRIEFING_UI.msg.notConfigured,
      },
      503,
    );
  }

  const subject = `Briefing · ${negocio} · ${nombre}`;
  const html = `
    <p>${BRIEFING_UI.mailIntro}</p>
    <p><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>
    ${email ? `<p><strong>Correo:</strong> ${escapeHtml(email)}</p>` : ""}
    ${telefono ? `<p><strong>Teléfono:</strong> ${escapeHtml(telefono)}</p>` : ""}
    <p><strong>Negocio:</strong> ${escapeHtml(negocio)}</p>
    <p><strong>Código postal:</strong> ${escapeHtml(codigoPostal)}</p>
    <p><strong>A qué se dedica:</strong></p>
    <p>${escapeHtml(ofrece).replace(/\n/g, "<br>")}</p>
    <p><strong>Clientes:</strong> ${escapeHtml(labelOf(BRIEFING_PUBLICO_TIPO, publicoTipo))}</p>
    ${
      publico
        ? `<p><strong>Más sobre el público:</strong></p><p>${escapeHtml(publico).replace(/\n/g, "<br>")}</p>`
        : ""
    }
    <p><strong>Tipo de encargo:</strong> ${escapeHtml(labelOf(BRIEFING_TIPOS, tipo))}</p>
    <p><strong>Web:</strong> ${escapeHtml(labelOf(BRIEFING_WEB_ESTADO, webEstado))}</p>
    <p><strong>Resultado en un año:</strong></p>
    <p>${escapeHtml(exito).replace(/\n/g, "<br>")}</p>
    <p><strong>Acción principal:</strong> ${escapeHtml(labelOf(BRIEFING_ACCIONES, accion))}</p>
    <p><strong>Necesidades:</strong> ${escapeHtml(labelsOf(BRIEFING_NECESIDADES, necesidades))}</p>
    <p><strong>Plazo:</strong> ${escapeHtml(labelOf(BRIEFING_PLAZOS, plazo))}</p>
    <p><strong>Presupuesto orientativo:</strong> ${escapeHtml(labelOf(BRIEFING_PRESUPUESTO, presupuesto))}</p>
    ${
      notas
        ? `<p><strong>Notas:</strong></p><p>${escapeHtml(notas).replace(/\n/g, "<br>")}</p>`
        : ""
    }
    ${
      attachments.length
        ? `<p><strong>Adjunto:</strong> ${escapeHtml(attachments[0]!.filename)}</p>`
        : ""
    }
    <p><strong>Consentimiento:</strong> política de privacidad y 14 años o más.</p>
    <p>Dominio sitio: ${escapeHtml(SITE.domain)}</p>
  `;

  try {
    await sendHtmlMail({
      subject,
      html,
      replyTo: email || undefined,
      attachments,
    });
    return json({ ok: true });
  } catch (err) {
    console.error("Error enviando briefing:", err);
    return json(
      {
        error: true,
        message: BRIEFING_UI.msg.mailFail,
      },
      500,
    );
  }
}
