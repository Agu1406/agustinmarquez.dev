/**
 * Envío de correo (solo servidor). Resend o SMTP.
 * No importar desde Client Components.
 *
 * Resend no acepta `from` con buzones de consumidor (Outlook, Gmail…).
 * Sin `RESEND_FROM` verificado, el fallback es el remitente de prueba de Resend
 * (solo entrega al correo de la cuenta Resend en plan free).
 */

/** Remitente de prueba de Resend (dominio ya verificado por ellos). */
export const RESEND_TEST_FROM = "Agustín Márquez <beth.t@example.com>";

export function escapeHtml(text: string): string {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/** Dominios que Resend no deja usar como From sin verificación imposible. */
function isConsumerMailDomain(email: string): boolean {
  const domain = email.split("@")[1]?.toLowerCase() || "";
  return (
    domain === "gmail.com" ||
    domain === "googlemail.com" ||
    domain === "outlook.com" ||
    domain === "outlook.es" ||
    domain === "hotmail.com" ||
    domain === "hotmail.es" ||
    domain === "live.com" ||
    domain === "live.es" ||
    domain === "msn.com" ||
    domain === "yahoo.com" ||
    domain === "yahoo.es" ||
    domain === "icloud.com" ||
    domain === "me.com" ||
    domain === "proton.me" ||
    domain === "protonmail.com"
  );
}

/**
 * Remitente Resend: `RESEND_FROM` o prueba `onboarding@resend.dev`.
 * Nunca reutiliza `CONTACT_EMAIL` (p. ej. Outlook) como From.
 */
export function resendFromAddress(to: string): string {
  const configured = process.env.RESEND_FROM?.trim() || "";
  if (configured) return configured;
  if (to && !isConsumerMailDomain(to)) {
    // Dominio propio sin RESEND_FROM: aún puede fallar si no está verificado
    // en Resend; mejor que Outlook/Gmail, y el ops doc pide RESEND_FROM.
    return `Agustín Márquez <${to}>`;
  }
  return RESEND_TEST_FROM;
}

export function mailConfig() {
  const to = process.env.CONTACT_EMAIL?.trim() || "";
  const useResend = Boolean(process.env.RESEND_API_KEY?.trim() && to);
  const useSmtp = Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim() &&
      to,
  );
  return { to, useResend, useSmtp, configured: useResend || useSmtp };
}

export type MailAttachment = {
  filename: string;
  content: Buffer;
  contentType: string;
};

type SendArgs = {
  subject: string;
  html: string;
  replyTo?: string;
  attachments?: MailAttachment[];
};

export async function sendHtmlMail({
  subject,
  html,
  replyTo,
  attachments = [],
}: SendArgs): Promise<void> {
  const { to, useResend, useSmtp } = mailConfig();
  if (!useResend && !useSmtp) {
    const error = new Error("Correo no configurado") as Error & {
      code: string;
    };
    error.code = "MAIL_UNCONFIGURED";
    throw error;
  }

  if (useResend) {
    const from = resendFromAddress(to);
    if (!process.env.RESEND_FROM?.trim() && from === RESEND_TEST_FROM) {
      console.warn(
        "RESEND_FROM no definido: se usa beth.t@example.com. En producción define un remitente de dominio verificado en Resend.",
      );
    }
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        html,
        reply_to: replyTo || undefined,
        attachments: attachments.map((file) => ({
          filename: file.filename,
          content: file.content.toString("base64"),
          content_type: file.contentType,
        })),
      }),
    });
    const data = (await res.json().catch(() => ({}))) as unknown;
    if (!res.ok) {
      console.error("Resend error:", res.status, data, { from, to });
      throw new Error("Resend rechazó el envío");
    }
    return;
  }

  const nodemailer = await import("nodemailer");
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || "587", 10),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to,
    subject,
    html,
    replyTo: replyTo || undefined,
    attachments: attachments.map((file) => ({
      filename: file.filename,
      content: file.content,
      contentType: file.contentType,
    })),
  });
}
