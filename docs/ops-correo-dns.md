# Checklist ops: correo del formulario + DNS (auditoría 10/12/2026)

No pegues claves en el chat ni en git. Solo variables en Vercel / DNS del registrador.

## Formulario 503 «no está configurado»

El API exige `CONTACT_EMAIL` y un canal de envío (`RESEND_API_KEY` o SMTP). Ver `frontend/.env.example` y `frontend/app/lib/mail.ts`.

En **Vercel → Settings → Environment Variables** (Production, y Preview si pruebas allí):

1. `CONTACT_EMAIL` = buzón donde quieres recibir las consultas (puede ser Outlook/Gmail).
2. Preferido: `RESEND_API_KEY` (Resend).
3. **`RESEND_FROM` (recomendado en producción)** = remitente verificado en Resend, p. ej. `Agustín Márquez <noreply@agustinmarquez.dev>`. **No** pongas aquí un Outlook/Gmail: Resend lo rechaza y el formulario responde 500.
4. Sin `RESEND_FROM`, el código usa `beth.t@example.com` (solo fiable hacia el correo de la cuenta Resend).
5. Alternativa SMTP: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` (y `SMTP_SECURE` si aplica).
6. **Redeploy** tras guardar variables.
7. Probar un envío real desde `/briefing` y desde `/contacto` (o la franja de consulta).

## Formulario 500 «No se pudo enviar»

Casi siempre es Resend rechazando el `from`:

1. Revisa logs de Vercel del POST a `/api/briefing` o `/api/consulta` (`Resend error:`).
2. En Resend → Domains: verifica `agustinmarquez.dev` (SPF/DKIM) o usa un dominio ya verificado.
3. Pon `RESEND_FROM` con ese dominio y vuelve a desplegar.
4. Confirma que `RESEND_API_KEY` es de la cuenta correcta (no caducada, entorno Production).

## DNS anti-suplantación

### Si el dominio NO envía correo (nadie manda desde @agustinmarquez.dev)

| Tipo | Nombre | Valor |
|------|--------|--------|
| TXT | `@` / `agustinmarquez.dev` | `v=spf1 -all` |
| TXT | `_dmarc` | `v=DMARC1; p=reject; adkim=s; aspf=s` |
| MX | `@` | prioridad `0`, host `.` (MX nulo) |

### Si el dominio SÍ envía con Resend

No uses `v=spf1 -all`. Añade SPF/DKIM/DMARC que indique el panel de Resend para el dominio, y verifica el dominio en Resend antes de usar `RESEND_FROM` con ese dominio.

## Tras arreglar el correo

- Reprobar adjuntos (tamaño, extensión falsa, magic bytes).
- Confirmar que no llegan envíos con el honeypot relleno.
- Rate limit propio: 5 POST/hora/IP en `/api/consulta` (mapa en memoria; en cold start se reinicia).

## CORS `Access-Control-Allow-Origin: *`

No aparece en el código del repo. Si el auditor lo vio en HTML, suele ser capa Vercel/proxy. Revisar respuesta en producción tras el redeploy con cabeceras nuevas; no añadir CORS abierto en `next.config`.

## Cabeceras y Next

- Next actualizado a 16.5.x; tras el 15/12/2026, revisar si hay otra tanda de parches.
- Cabeceras de seguridad en `frontend/next.config.ts`.
- `/.well-known/security.txt` publicado.
