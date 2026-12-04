/**
 * Envío de correo (solo servidor). Resend o SMTP.
 * No importar desde Client Components.
 */

export function escapeHtml(text: string): string {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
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
    const from =
      process.env.RESEND_FROM?.trim() ||
      `Agustín Márquez <${to}>`;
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
      console.error("Resend error:", res.status, data);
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
