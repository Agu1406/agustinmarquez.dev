# Checklist ops: correo del formulario + DNS (auditoría 10/12/2026)

No pegues claves en el chat ni en git. Solo variables en Vercel / DNS del registrador.

## Formulario 503 «no está configurado»

El API exige `CONTACT_EMAIL` y un canal de envío (`RESEND_API_KEY` o SMTP). Ver `frontend/.env.example` y `frontend/app/lib/mail.ts`.

En **Vercel → Settings → Environment Variables** (Production, y Preview si pruebas allí):

1. `CONTACT_EMAIL` = buzón donde quieres recibir las consultas.
2. Preferido: `RESEND_API_KEY` (Resend).
3. Opcional: `RESEND_FROM` = remitente verificado en Resend (idealmente dominio propio).
4. Alternativa SMTP: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` (y `SMTP_SECURE` si aplica).
5. **Redeploy** tras guardar variables.
6. Probar un envío real desde `/contacto` o la franja de consulta.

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
