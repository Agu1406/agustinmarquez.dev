# Frontend (agustinmarquez.dev)

Next.js: portfolio, hub `/clases` y reserva Cal.com.

## Arranque

```bash
npm install
cp .env.example .env.local
npm run dev
```

## `CAL_API_KEY`

Clave en [Cal.com → Settings → Developer → API keys](https://app.cal.com/settings/developer/api-keys). Solo servidor. Nunca en git ni en el cliente (`NEXT_PUBLIC_…` no).

| Entorno | Dónde va |
|---------|----------|
| Local (`npm run dev` / `next start`) | `frontend/.env.local` (copiar desde `.env.example`). Vercel **no** sube este fichero. |
| Producción / Preview | [Vercel](https://vercel.com) → proyecto del frontend (Root Directory `frontend`) → **Settings → Environment Variables** → Name `CAL_API_KEY` → Environments **Production** (y **Preview** si quieres el aviso también en PR) → guardar → **Redeploy** el deployment de Production. |

- Sin clave (local o hosting): el embed de `/clases/reservar` funciona; el aviso de días libres es **genérico**.
- Con clave: `lib/cal/diasLibres.ts` prioriza overrides largos y muestra **horas de slots libres** del evento `clase` (restan reservas; cache 15 min). Ver `CONTEXT.md` §11.
- Tras añadir o rotar la clave en Vercel: **redeploy**. Sin variable en Production el aviso genérico es el comportamiento esperado.

## Confirmación tras reservar

Tras una reserva correcta en el **embed** de la web, `CalBooker` escucha `bookingSuccessfulV2` y navega a `/clases/reservar/ok` (con `uid`, `title`, `startTime`, `endTime` si vienen).

**Nota:** el *Redirect on booking* nativo de Cal (`successRedirectUrl`) exige **plan Team**; en la cuenta personal la API responde 403. Por eso la confirmación en dominio propio va por el evento del embed, no por el panel Confirmation. Si alguien reserva en `cal.com/...` a pelo (enlace «Abrir en Cal.com»), verá la thank-you de Cal, no `/ok`.

Páginas en el sitio (`noindex`, fuera del sitemap):

| Ruta | Uso |
|------|-----|
| `/clases/reservar/ok` | Éxito tras embed. |
| `/clases/reservar/no-disponible` | Fallo suave (hueco pillado u otro error). Sin auto-redirect de Cal. |
